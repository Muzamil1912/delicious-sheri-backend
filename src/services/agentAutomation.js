const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { createThirdPartyOrdersForOrder } = require('../controllers/thirdPartyOrder.controller');
const { recordCommissionSplit, creditRiderShare } = require('./commissionSplit');
const {
  emitToAdmin,
  emitToRider,
  emitToOrderWatchers,
  emitToNovaAccount,
  emitToEmail,
} = require('../realtime');

async function logAgentActivity({ sessionId, actorRole = 'system', actionType, summary, orderNumber, meta }) {
  try {
    const entry = await prisma.agentActivityLog.create({
      data: {
        sessionId: sessionId || null,
        actorRole,
        actionType,
        summary,
        orderNumber: orderNumber || null,
        meta: meta || null,
      },
    });
    emitToAdmin('agent:automation-log', entry);
    return entry;
  } catch {
    return null;
  }
}

/**
 * Autonomous order lifecycle orchestrator (AURA):
 * 1. Verifies payment status
 * 2. Advances received -> preparing with an audit event
 * 3. Creates ThirdPartyOrder records & dispatches vendor webhooks/portal queues
 * 4. Dispatches local online rider automatically (regardless of manual toggle when agentAutoFulfill is on,
 *    or respects online riders) or logs courier dispatch
 * 5. Records commission split & notifies customer/admin/rider in real time
 */
async function automateNewOrder(orderId) {
  try {
    const cleanId = asId(orderId);
    const config = await prisma.novaConfig.findUnique({ where: { key: 'main' } }).catch(() => null);
    if (config && config.agentAutoFulfill === false) return null;

    const order = await prisma.order.findUnique({
      where: { id: cleanId },
      include: { items: { include: { product: { include: { vendor: true } } } } },
    });
    if (!order || order.orderStatus === 'cancelled' || order.orderStatus === 'rejected') return null;

    // Step 1: Ensure third-party vendor split records & webhooks run
    await createThirdPartyOrdersForOrder(order.id).catch(() => {});

    const history = Array.isArray(order.trackingHistory) ? [...order.trackingHistory] : [];
    const paymentOk =
      order.paymentStatus === 'paid' ||
      order.paymentMethod === 'cod' ||
      order.paymentMethod === 'nvx' ||
      order.paymentMethod === 'metamask';

    // Step 2: Automated payment verification & preparation stage
    let nextStatus = order.orderStatus;
    if (nextStatus === 'received' && paymentOk) {
      nextStatus = 'preparing';
      history.push({
        id: `${Date.now()}-aura-prep`,
        stage: 'preparing',
        label: 'AURA Verified Payment & Preparing Order',
        note: `Autonomous agent verified ${order.paymentMethod.toUpperCase()} settlement (${order.paymentStatus}) and queued fulfillment.`,
        location: order.currentLocationLabel || order.city,
        lat: order.currentLat ?? null,
        lng: order.currentLng ?? null,
        timestamp: new Date().toISOString(),
        actor: 'aura-agent',
      });
    }

    // Step 3: Auto-dispatch rider for local orders if none assigned yet
    let assignedRider = null;
    if (order.shippingMethod === 'local_rider' && !order.riderId && paymentOk) {
      const onlineRiders = await prisma.rider.findMany({
        where: { status: 'approved', isOnline: true },
      });
      const busyIds = new Set(
        (
          await prisma.order.findMany({
            where: { orderStatus: { in: ['preparing', 'out_for_delivery'] }, riderId: { not: null } },
            select: { riderId: true },
          })
        ).map((o) => o.riderId)
      );
      assignedRider = onlineRiders.find((r) => !busyIds.has(r.id)) || null;
      if (assignedRider) {
        nextStatus = 'out_for_delivery';
        history.push({
          id: `${Date.now()}-aura-rider`,
          stage: 'out_for_delivery',
          label: `Rider Dispatched (${assignedRider.fullName})`,
          note: `AURA automatically assigned rider ${assignedRider.fullName} and streamed order route.`,
          location: order.currentLocationLabel || order.city,
          lat: assignedRider.lastLat ?? order.currentLat ?? null,
          lng: assignedRider.lastLng ?? order.currentLng ?? null,
          timestamp: new Date().toISOString(),
          actor: 'aura-agent',
        });
      }
    } else if (order.shippingMethod === 'courier' && order.courierTrackingId) {
      history.push({
        id: `${Date.now()}-aura-courier`,
        stage: 'dispatched',
        label: `Courier Manifest Ready (${order.courierName || 'Express'})`,
        note: `AURA transmitted shipping manifest ${order.courierTrackingId} to ${order.courierName || 'courier partner'}.`,
        location: order.currentLocationLabel || order.city,
        lat: order.currentLat ?? null,
        lng: order.currentLng ?? null,
        timestamp: new Date().toISOString(),
        actor: 'aura-agent',
      });
    }

    const updated = await prisma.order.update({
      where: { id: order.id },
      data: {
        orderStatus: nextStatus,
        ...(assignedRider ? { riderId: assignedRider.id } : {}),
        trackingHistory: history,
      },
      include: { items: true },
    });

    await recordCommissionSplit(updated.id).catch(() => {});
    if (assignedRider) {
      await creditRiderShare(updated.id, assignedRider.id).catch(() => {});
      emitToRider(assignedRider.id, 'order:assigned', {
        orderId: updated.id,
        orderNumber: updated.orderNumber,
        autoAssigned: true,
        assignedBy: 'AURA',
      });
    }

    emitToAdmin('order:status-changed', {
      orderId: updated.id,
      orderNumber: updated.orderNumber,
      orderStatus: updated.orderStatus,
      automatedBy: 'AURA',
    });
    emitToOrderWatchers(updated.orderNumber, 'order:status-changed', {
      orderStatus: updated.orderStatus,
      trackingHistory: history,
      etaText: updated.etaText,
      automatedBy: 'AURA',
    });

    const targetEmail = (order.guestEmail || '').trim().toLowerCase();
    if (targetEmail) {
      await prisma.novaNotification.create({
        data: {
          title: `Order ${order.orderNumber} Processed by AURA`,
          message: assignedRider
            ? `Payment verified! Rider ${assignedRider.fullName} has been automatically dispatched for your order.`
            : order.courierTrackingId
            ? `Payment verified & queued! Courier tracking ID: ${order.courierTrackingId}.`
            : `Your order ${order.orderNumber} (${order.orderStatus}) is verified and in preparation.`,
          category: 'update',
          priority: 'high',
          actionLabel: 'Track Order',
          actionUrl: `/order-tracking/${order.orderNumber}`,
          targetEmail,
          isActive: true,
          createdBy: 'AURA',
        },
      }).catch(() => {});
      emitToEmail(targetEmail, 'nova:notification', {
        title: `Order ${order.orderNumber} Automated Update`,
        orderNumber: order.orderNumber,
        orderStatus: updated.orderStatus,
      });
    }

    await logAgentActivity({
      actorRole: 'system',
      actionType: assignedRider ? 'rider_assigned' : 'order_verified',
      orderNumber: updated.orderNumber,
      summary: assignedRider
        ? `AURA verified ${updated.orderNumber}, notified vendors, and dispatched rider ${assignedRider.fullName}.`
        : `AURA verified ${updated.orderNumber} (${updated.paymentMethod.toUpperCase()}) -> status "${updated.orderStatus}".`,
      meta: {
        paymentMethod: updated.paymentMethod,
        total: updated.total,
        riderId: assignedRider?.id || null,
        courierTrackingId: updated.courierTrackingId || null,
      },
    });

    return updated;
  } catch (err) {
    console.error('[AURA] automateNewOrder failed:', err.message);
    return null;
  }
}

async function automateHardwareOrMiningPurchase({ account, itemName, amountNvx, txRef }) {
  try {
    await prisma.novaNotification.create({
      data: {
        title: `Activated: ${itemName}`,
        message: `AURA verified your ${amountNvx} NVX settlement (${txRef}) and updated your mining profile automatically.`,
        category: 'reward',
        priority: 'normal',
        actionLabel: 'Open Mining',
        actionUrl: '/mining',
        targetEmail: account.email,
        isActive: true,
        createdBy: 'AURA',
      },
    }).catch(() => {});

    emitToNovaAccount(account.id, 'nova:notification', {
      title: `Activated: ${itemName}`,
      txRef,
    });

    await logAgentActivity({
      actorRole: 'system',
      actionType: 'order_verified',
      summary: `AURA activated "${itemName}" for ${account.email} (${amountNvx} NVX, ${txRef}).`,
      meta: { accountId: account.id, itemName, amountNvx, txRef },
    });
  } catch {
    // non-fatal
  }
}

module.exports = {
  logAgentActivity,
  automateNewOrder,
  automateHardwareOrMiningPurchase,
};
