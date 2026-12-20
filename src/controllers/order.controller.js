const crypto = require('crypto');
const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { generateOrderNumber } = require('../utils/orderNumber');
const { generateDeliveryCode } = require('../utils/codes');
const { creditWallet } = require('../utils/wallet');
const { tryAutoAssign } = require('../utils/autoAssign');
const { createThirdPartyOrdersForOrder } = require('./thirdPartyOrder.controller');
const { recordCommissionSplit } = require('../services/commissionSplit');
const { emitToAdmin, emitToOrderWatchers } = require('../realtime');
const { recordAndBroadcastTransaction } = require('../services/transactionBus');
const {
  ensureMerchantVaultAccount,
  routeCustomerCoinPaymentToMerchant,
  settleOrderDeliveryAndVendorCryptoPayouts,
} = require('../services/cryptoSettlement');
const { automateNewOrder } = require('../services/agentAutomation');
const { loadWhatsAppState, sendWhatsAppMessage } = require('../services/whatsappBridge');

function isValidObjectId(val) {
  return typeof val === 'string' && /^[0-9a-fA-F]{24}$/.test(val.trim());
}

const optStr = z.preprocess((v) => {
  if (v === null || v === undefined) return undefined;
  const s = String(v).trim();
  return s === '' ? undefined : s;
}, z.string().optional());

const itemSchema = z.object({
  productId: z.string().min(1, 'Invalid product selected.'),
  quantity: z.coerce.number().int().positive('Quantity must be at least 1.'),
});

const createOrderSchema = z.object({
  items: z.array(itemSchema).min(1, 'Your cart is empty — add a product first.'),
  shippingAddress: z.string().trim().min(3, 'Enter a valid delivery address.'),
  city: z.string().trim().min(2, 'Enter a valid city name.'),
  area: optStr,
  street: optStr,
  isRural: z.boolean().optional(),
  paymentMethod: z.string().trim().min(2).max(60),
  paymentDetails: z.record(z.any()).optional(),
  courierId: optStr,
  shippingSpeed: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.enum(['express', 'economy']).optional()),
  guestName: optStr,
  guestEmail: z.preprocess((v) => {
    if (v === null || v === undefined) return undefined;
    const s = String(v).trim();
    return s === '' ? undefined : s;
  }, z.string().email('Enter a valid email address.').optional()),
  guestPhone: optStr,
});

const STORE_CITY = process.env.STORE_CITY || 'Karachi';

const CITY_COORDS = {
  karachi: { lat: 24.8607, lng: 67.0011 },
  lahore: { lat: 31.5204, lng: 74.3587 },
  islamabad: { lat: 33.6844, lng: 73.0479 },
  rawalpindi: { lat: 33.5651, lng: 73.0169 },
  faisalabad: { lat: 31.4504, lng: 73.1350 },
  multan: { lat: 30.1575, lng: 71.5249 },
  peshawar: { lat: 34.0151, lng: 71.5249 },
  quetta: { lat: 30.1798, lng: 66.9750 },
  hyderabad: { lat: 25.3960, lng: 68.3578 },
  sialkot: { lat: 32.4945, lng: 74.5229 },
  gujranwala: { lat: 32.1877, lng: 74.1945 },
  bahawalpur: { lat: 29.3544, lng: 71.6911 },
  sukkur: { lat: 27.7052, lng: 68.8574 },
  abbottabad: { lat: 34.1688, lng: 73.2215 },
};

function coordsForCity(city, offset = false) {
  const key = String(city || '').trim().toLowerCase();
  const base = CITY_COORDS[key] || { lat: 24.8607, lng: 67.0011 };
  if (!offset) return base;
  return {
    lat: Number((base.lat + 0.032).toFixed(5)),
    lng: Number((base.lng + 0.041).toFixed(5)),
  };
}

const STAGE_LABELS = {
  received: 'Order Received',
  preparing: 'Preparing Order',
  dispatched: 'Dispatched from Hub',
  in_transit: 'In Transit',
  out_for_delivery: 'Out for Delivery',
  arrived_at_doorstep: 'Arrived at Doorstep',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  rejected: 'Delivery Rejected',
};

function buildTrackingEvent({ stage, label, note, location, lat, lng, actor = 'system' }) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    stage,
    label: label || STAGE_LABELS[stage] || stage,
    note: note || '',
    location: location || STORE_CITY,
    lat: lat !== undefined && lat !== null ? Number(lat) : null,
    lng: lng !== undefined && lng !== null ? Number(lng) : null,
    timestamp: new Date().toISOString(),
    actor,
  };
}

function normalizeHistory(raw) {
  return Array.isArray(raw) ? raw : [];
}

function sanitizePaymentDetails(method, raw) {
  if (!raw || typeof raw !== 'object') return null;
  const clean = {};
  if (method === 'easypaisa' && raw.easypaisaPhone) clean.phone = String(raw.easypaisaPhone).trim();
  else if (method === 'jazzcash' && raw.jazzcashPhone) clean.phone = String(raw.jazzcashPhone).trim();
  else if (method === 'sadapay' && raw.sadapayPhone) clean.phone = String(raw.sadapayPhone).trim();
  else if (method === 'paypal' && raw.paypalEmail) clean.paypalEmail = String(raw.paypalEmail).trim();
  else if (['visa', 'mastercard', 'debit_card'].includes(method) && raw.cardDetails?.number) {
    const digits = String(raw.cardDetails.number).replace(/\D/g, '');
    if (digits.length >= 4) clean.cardLast4 = digits.slice(-4);
  } else {
    if (raw.customWalletAccount) clean.account = String(raw.customWalletAccount).trim();
    if (raw.customWalletRef) clean.reference = String(raw.customWalletRef).trim();
    if (raw.phone) clean.phone = String(raw.phone).trim();
  }
  return Object.keys(clean).length > 0 ? clean : null;
}

async function createOrder(req, res, next) {
  try {
    const data = createOrderSchema.parse(req.body);
    data.paymentMethod = data.paymentMethod.toLowerCase();
    const isMetaMaskPay = data.paymentMethod === 'metamask';
    const isNexoraPay = data.paymentMethod === 'nvx' || data.paymentMethod === 'nova_coin' || data.paymentMethod === 'nexora';
    const isCoinPay = isMetaMaskPay || isNexoraPay;
    if (isNexoraPay) data.paymentMethod = 'nvx';

    if (data.paymentMethod !== 'cod' && !isCoinPay) {
      const config = await prisma.paymentMethodConfig.findUnique({ where: { method: data.paymentMethod } });
      if (!config || !config.isEnabled) {
        return res.status(400).json({ error: 'Selected payment method is not enabled.' });
      }
    }
    if (isNexoraPay && !req.user?.email) {
      return res.status(401).json({ error: 'Sign in first to pay with Nexora / NexVora (NVX) wallet, or select MetaMask / PKR payment.' });
    }
    const paymentDetails = sanitizePaymentDetails(data.paymentMethod, data.paymentDetails);
    if (!req.user && !data.guestEmail) {
      return res.status(400).json({ error: 'Guest checkout requires at least an email.' });
    }

    const productIds = data.items.map((i) => String(i.productId).trim());
    if (!productIds.every(isValidObjectId)) {
      return res.status(400).json({ error: 'One or more selected products have an invalid ID. Please refresh your cart.' });
    }
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      include: { vendor: true },
    });

    if (products.length !== new Set(productIds).size) {
      return res.status(400).json({ error: 'One or more products are no longer available.' });
    }

    let subtotal = 0;
    let totalWeightGrams = 0;
    const orderItemsData = data.items.map((i) => {
      const product = products.find((p) => p.id === i.productId);
      if (product.stock < i.quantity) {
        throw Object.assign(new Error(`${product.name} is out of stock.`), { status: 409 });
      }
      subtotal += product.price * i.quantity;
      totalWeightGrams += (product.weightGrams || 500) * i.quantity;
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: i.quantity,
        isReturnable: product.isReturnable,
        brandType: product.brandType,
      };
    });

    const brandType = products.some((p) => p.brandType === 'general') ? 'general' : 'bakery';
    const isCrossCity = products.some((p) => (p.vendor?.city || STORE_CITY).toLowerCase() !== data.city.trim().toLowerCase());

    const platformSetting = await prisma.platformSetting.findFirst();
    const defaultLocalFee = platformSetting?.defaultLocalFee ?? 200;
    const cargoBaseFee = platformSetting?.cargoBaseFee ?? 150;
    const cargoRatePerKg = platformSetting?.cargoRatePerKg ?? 120;

    let shippingMethod = 'local_rider';
    let deliveryFee = defaultLocalFee;
    let courierFields = {};

    if (data.courierId) {
      if (!isValidObjectId(data.courierId)) {
        return res.status(400).json({ error: 'Invalid shipping courier selected.' });
      }
      const courier = await prisma.courierCompany.findUnique({ where: { id: data.courierId } });
      if (!courier || !courier.isActive || !courier.isAuthorized) {
        return res.status(400).json({ error: 'That shipping option is not available.' });
      }
      const speed = data.shippingSpeed || 'economy';
      shippingMethod = courier.kind === 'local' ? 'local_rider' : 'courier';
      deliveryFee = speed === 'express' ? courier.expressFee : courier.economyFee;
      const courierTrackingId = 'TRK' + Math.floor(100000 + Math.random() * 900000);
      const trackingUrl = (courier.trackingUrlTemplate || '').replace('{trackingId}', courierTrackingId);
      courierFields = {
        shippingSpeed: speed,
        courierCompanyId: courier.id,
        courierName: courier.name,
        courierTrackingId,
        courierStatus: 'booked',
        courierTrackingUrl: trackingUrl || null,
        cargoFee: 0,
      };
    } else if (isCrossCity) {
      shippingMethod = 'courier';
      deliveryFee = 0;
      const weightKg = totalWeightGrams / 1000;
      const cargoFee = Math.round(cargoBaseFee + weightKg * cargoRatePerKg);
      const activeDistantCouriers = await prisma.courierCompany.findMany({
        where: { isActive: true, isAuthorized: true, kind: 'distant' },
      });
      const chosenCourier = activeDistantCouriers[0] || null;
      const courierTrackingId = 'TRK' + Math.floor(100000 + Math.random() * 900000);
      const trackingUrl = chosenCourier?.trackingUrlTemplate
        ? chosenCourier.trackingUrlTemplate.replace('{trackingId}', courierTrackingId)
        : null;
      courierFields = {
        cargoFee,
        courierCompanyId: chosenCourier?.id || null,
        courierName: chosenCourier?.name || 'Standard Courier',
        courierTrackingId,
        courierStatus: 'booked',
        courierTrackingUrl: trackingUrl,
      };
    }

    const total = subtotal + deliveryFee + (courierFields.cargoFee || 0);
    const originCoords = coordsForCity(STORE_CITY, false);
    const destCoords = coordsForCity(data.city, true);
    const initialHistory = [
      buildTrackingEvent({
        stage: 'received',
        label: 'Order Received',
        note: 'Order placed and queued for preparation.',
        location: `${STORE_CITY} Central Hub`,
        lat: originCoords.lat,
        lng: originCoords.lng,
        actor: 'system',
      }),
    ];

    const newOrderNumber = generateOrderNumber();
    let coinRouteMeta = null;

    // Preload read/setup queries BEFORE opening interactive transaction to keep MongoDB TX < 1s
    let preloadedNovaCfg = null;
    let preloadedNvxAcc = null;
    let preloadedMerchantVault = null;
    let preloadedRequiredNvx = 0;
    if (isCoinPay) {
      preloadedNovaCfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
      const coinValuePkr = Math.max(0.01, Number(preloadedNovaCfg?.coinValuePkr) || 28);
      preloadedRequiredNvx = Number((total / coinValuePkr).toFixed(4));
      const userEmail = (req.user?.email || data.guestEmail || '').trim().toLowerCase();
      [preloadedNvxAcc, preloadedMerchantVault] = await Promise.all([
        userEmail ? prisma.novaAccount.findUnique({ where: { email: userEmail } }) : Promise.resolve(null),
        ensureMerchantVaultAccount(prisma, preloadedNovaCfg),
      ]);
    }

    let safeUserId = isValidObjectId(req.user?.id) ? String(req.user.id).trim() : undefined;
    if (!safeUserId && req.user?.email) {
      const linkedUser = await prisma.user.findUnique({
        where: { email: String(req.user.email).trim().toLowerCase() },
        select: { id: true },
      });
      if (linkedUser?.id && isValidObjectId(linkedUser.id)) safeUserId = linkedUser.id;
    }

    const order = await prisma.$transaction(async (tx) => {
      let nvxTxHash = null;
      let requiredNvx = preloadedRequiredNvx;
      if (isCoinPay) {
        coinRouteMeta = await routeCustomerCoinPaymentToMerchant({
          tx,
          customerAccount: preloadedNvxAcc,
          merchantVault: preloadedMerchantVault,
          orderNumber: newOrderNumber,
          totalPkr: total,
          requiredNvx,
          walletType: isMetaMaskPay ? 'metamask' : 'nexora',
          externalWalletAddress: req.body?.paymentDetails?.walletAddress,
          onChainTxHash: req.body?.paymentDetails?.txHash,
          config: preloadedNovaCfg,
        });
        coinRouteMeta.requiredNvx = requiredNvx;
        coinRouteMeta.customerAccountId = preloadedNvxAcc?.id || null;
        nvxTxHash = coinRouteMeta.txHash;
      }

      const orderData = {
        orderNumber: newOrderNumber,
        ...(safeUserId ? { userId: safeUserId } : {}),
        guestName: data.guestName || req.user?.name || undefined,
        guestEmail: data.guestEmail || req.user?.email || undefined,
        guestPhone: data.guestPhone || undefined,
        shippingAddress: data.shippingAddress,
        city: data.city,
        area: data.area,
        street: data.street,
        isRural: data.isRural || false,
        subtotal,
        deliveryFee,
        total,
        paymentMethod: data.paymentMethod,
        paymentStatus: isCoinPay ? 'paid' : 'pending',
        ...(nvxTxHash ? { paymentRef: nvxTxHash } : {}),
        paymentDetails: isCoinPay
          ? {
              ...(paymentDetails || {}),
              paidNvx: requiredNvx,
              txHash: nvxTxHash,
              walletType: coinRouteMeta?.walletType,
              sourceWallet: coinRouteMeta?.sourceWallet,
              destinationWallet: coinRouteMeta?.destinationWallet,
            }
          : paymentDetails,
        orderStatus: 'received',
        brandType,
        shippingMethod,
        ...courierFields,
        deliveryCode: generateDeliveryCode(),
        trackingHistory: initialHistory,
        currentLocationLabel: `${STORE_CITY} Central Hub`,
        currentLat: originCoords.lat,
        currentLng: originCoords.lng,
        destLat: destCoords.lat,
        destLng: destCoords.lng,
        etaText: isCrossCity ? '2-4 days' : '30-45 mins',
        items: { create: orderItemsData },
      };

      const created = await tx.order.create({
        data: orderData,
        include: { items: true },
      });

      for (const item of orderItemsData) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return created;
    }, { maxWait: 10000, timeout: 20000 });

    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: coinRouteMeta?.txHash || `ORD-${order.orderNumber}`,
        category: isCoinPay ? 'merchant_route' : 'order_payment',
        module: 'customer',
        title: isCoinPay
          ? `Order ${order.orderNumber} (${isMetaMaskPay ? 'MetaMask' : 'Nexora'} -> Merchant)`
          : `Order ${order.orderNumber} Placed (${order.paymentMethod.toUpperCase()})`,
        amount: isCoinPay ? coinRouteMeta.requiredNvx : Number(order.total || 0),
        currency: isCoinPay ? 'NVX' : 'PKR',
        secondaryAmount: isCoinPay ? Number(order.total || 0) : null,
        secondaryCurrency: isCoinPay ? 'PKR' : null,
        status: order.paymentStatus === 'paid' || order.paymentMethod === 'cod' ? 'completed' : 'pending',
        paymentMethod: order.paymentMethod,
        walletType: isCoinPay ? coinRouteMeta.walletType : 'fiat',
        sourceWallet: isCoinPay ? coinRouteMeta.sourceWallet : (order.guestEmail || order.guestName || 'Customer'),
        destinationWallet: isCoinPay ? coinRouteMeta.destinationWallet : 'Delicious Sheri Store',
        orderId: order.id,
        orderNumber: order.orderNumber,
        userId: order.userId || undefined,
        userEmail: order.guestEmail || req.user?.email || undefined,
        novaAccountId: coinRouteMeta?.customerAccountId || undefined,
        onChainTxHash: coinRouteMeta?.txHash || undefined,
        note: isCoinPay
          ? `Routed ${coinRouteMeta.requiredNvx} NVX (Rs ${Number(order.total).toLocaleString()}) to Merchant Wallet`
          : `Order ${order.orderNumber} created cleanly (${order.paymentMethod.toUpperCase()})`,
        meta: { popupEligible: false, suppressPopup: true },
      },
      {
        admin: false,
        broadcastPopup: false,
        orderNumber: order.orderNumber,
        userIds: order.userId ? [order.userId] : [],
        emails: [order.guestEmail, req.user?.email].filter(Boolean),
        novaAccountIds: coinRouteMeta?.customerAccountId ? [coinRouteMeta.customerAccountId] : [],
      }
    );

    let finalOrder = order;
    try {
      const automated = await automateNewOrder(order.id);
      if (automated) finalOrder = automated;
    } catch (autoErr) {
      console.error('[Order] AURA automation fallback:', autoErr.message);
      createThirdPartyOrdersForOrder(order.id).catch(() => {});
      if (order.paymentMethod === 'cod' || order.paymentMethod === 'nvx' || order.paymentMethod === 'metamask') {
        tryAutoAssign(order.id).catch(() => {});
        recordCommissionSplit(order.id).catch(() => {});
      }
    }

    // Real-time Admin Order Alert with buyer identity, product summary, and photo
    try {
      const firstProductId = order.items?.[0]?.productId;
      const firstProduct = firstProductId
        ? await prisma.product.findUnique({ where: { id: firstProductId }, select: { name: true, imageUrl: true } }).catch(() => null)
        : null;
      emitToAdmin('admin:order-alert', {
        id: order.id,
        orderNumber: order.orderNumber,
        customerName: order.guestName || req.user?.name || order.guestEmail || 'Customer',
        customerEmail: order.guestEmail || req.user?.email || '',
        productName: firstProduct?.name || `${order.items?.length || 1} item(s)`,
        itemCount: (order.items || []).reduce((s, i) => s + Number(i.quantity || 1), 0) || 1,
        photoUrl: firstProduct?.imageUrl || '',
        total: Number(order.total || 0),
        currency: isCoinPay ? 'NVX / PKR' : 'PKR',
        paidNvx: coinRouteMeta?.requiredNvx || null,
        paymentMethod: order.paymentMethod,
        channel: isCoinPay ? 'nexvora-nvx' : 'customer-web',
        status: finalOrder.orderStatus || 'received',
        createdAt: order.createdAt || new Date().toISOString(),
      });

      // Automatic WhatsApp admin notification when enabled
      const { wa } = await loadWhatsAppState();
      if (wa.enabled && wa.autoNotifyOrders) {
        const waMsg = `🛒 New Order ${order.orderNumber}\nCustomer: ${order.guestName || req.user?.name || order.guestEmail || 'Customer'}\nItem: ${firstProduct?.name || `${order.items?.length || 1} item(s)`}\nTotal: Rs ${Number(order.total || 0).toLocaleString()} (${String(order.paymentMethod || '').toUpperCase()})`;
        sendWhatsAppMessage({
          to: wa.adminPhone,
          message: waMsg,
          mediaUrl: firstProduct?.imageUrl || '',
          category: 'new_order',
          meta: { orderNumber: order.orderNumber },
        }).catch(() => {});
      }
    } catch {
      // non-blocking alert
    }

    res.status(201).json({ order: finalOrder, transactionReceipt });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function getOrderByNumber(req, res, next) {
  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber: req.params.orderNumber },
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, slug: true, price: true, stock: true, imageUrl: true, brandType: true } },
          },
        },
        rider: {
          select: {
            id: true,
            fullName: true,
            phone: true,
            bikeNumber: true,
            lastLat: true,
            lastLng: true,
            lastLocationAt: true,
          },
        },
        thirdPartyOrders: { include: { vendor: { select: { name: true, logoUrl: true } } } },
      },
    });
    if (!order) return res.status(404).json({ error: 'Order not found.' });

    const thirdPartyOrders = order.thirdPartyOrders.map((tp) => ({
      vendorName: tp.vendor.name,
      vendorLogoUrl: tp.vendor.logoUrl,
      trackingId: tp.trackingId,
      courierName: tp.courierName,
      dispatchStatus: tp.dispatchStatus,
    }));

    const origin = coordsForCity(STORE_CITY, false);
    const dest = order.destLat && order.destLng
      ? { lat: order.destLat, lng: order.destLng }
      : coordsForCity(order.city, true);
    const currentLat = order.rider?.lastLat ?? order.currentLat ?? origin.lat;
    const currentLng = order.rider?.lastLng ?? order.currentLng ?? origin.lng;

    res.json({
      order: {
        ...order,
        trackingHistory: normalizeHistory(order.trackingHistory),
        currentLat,
        currentLng,
        destLat: dest.lat,
        destLng: dest.lng,
        thirdPartyOrders,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function myOrders(req, res, next) {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, slug: true, price: true, stock: true, imageUrl: true, brandType: true } },
          },
        },
        rider: {
          select: {
            id: true,
            fullName: true,
            phone: true,
            bikeNumber: true,
            lastLat: true,
            lastLng: true,
            lastLocationAt: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      orders: orders.map((o) => ({
        ...o,
        trackingHistory: normalizeHistory(o.trackingHistory),
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function cancelOrder(req, res, next) {
  try {
    const orderId = asId(req.params.id);
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    if (req.user && order.userId !== req.user.id) {
      return res.status(403).json({ error: 'This is not your order.' });
    }
    if (!['received', 'preparing'].includes(order.orderStatus)) {
      return res.status(400).json({ error: 'This order can no longer be cancelled.' });
    }

    const history = [
      ...normalizeHistory(order.trackingHistory),
      buildTrackingEvent({ stage: 'cancelled', label: 'Order Cancelled', note: 'Cancelled by customer.', location: order.city, actor: 'customer' }),
    ];

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { orderStatus: 'cancelled', trackingHistory: history },
    });

    if (order.userId && order.paymentStatus === 'paid') {
      await creditWallet('customer', order.userId, order.total, `Cancelled order ${order.orderNumber} — advance payment converted to wallet credit`, order.id);
    }

    emitToAdmin('order:status-changed', { orderId: updated.id, orderNumber: updated.orderNumber, event: 'cancelled' });
    emitToOrderWatchers(updated.orderNumber, 'order:status-changed', { orderStatus: updated.orderStatus, trackingHistory: history });
    res.json({ order: updated });
  } catch (err) {
    next(err);
  }
}

async function customerConfirmDelivery(req, res, next) {
  try {
    const { orderNumber } = req.params;
    const { deliveryCode } = req.body || {};

    const order = await prisma.order.findUnique({ where: { orderNumber } });
    if (!order) return res.status(404).json({ error: 'Order not found.' });

    if (order.orderStatus === 'delivered') {
      return res.json({ order, alreadyDelivered: true });
    }
    if (order.orderStatus === 'cancelled' || order.orderStatus === 'rejected') {
      return res.status(400).json({ error: 'Cannot confirm delivery on a cancelled or rejected order.' });
    }

    const history = normalizeHistory(order.trackingHistory);
    const reachedDoorstep = Boolean(order.riderArrivedAt) || history.some((h) => h.stage === 'arrived_at_doorstep');
    const canConfirm =
      order.orderStatus === 'out_for_delivery' ||
      reachedDoorstep ||
      order.courierStatus === 'in_transit';

    if (!canConfirm) {
      return res.status(400).json({ error: 'Parcel is not out for delivery yet.' });
    }

    if (deliveryCode && String(deliveryCode).trim() !== order.deliveryCode) {
      return res.status(400).json({ error: 'Incorrect 4-digit delivery code.' });
    }

    const dest = order.destLat && order.destLng
      ? { lat: order.destLat, lng: order.destLng }
      : coordsForCity(order.city, true);

    const newEvent = buildTrackingEvent({
      stage: 'delivered',
      label: 'Delivered & Confirmed by Customer',
      note: 'Customer confirmed parcel receipt at doorstep.',
      location: `${order.shippingAddress}, ${order.city}`,
      lat: dest.lat,
      lng: dest.lng,
      actor: 'customer',
    });
    const updatedHistory = [...history, newEvent];
    const now = new Date();

    const updated = await prisma.order.update({
      where: { id: order.id },
      data: {
        orderStatus: 'delivered',
        courierStatus: order.shippingMethod === 'courier' ? 'delivered' : order.courierStatus,
        customerConfirmedDeliveryAt: now,
        deliveryConfirmedAt: order.deliveryConfirmedAt || now,
        deliveryCodeVerifiedAt: order.deliveryCodeVerifiedAt || now,
        returnLocked: true,
        currentLocationLabel: `${order.shippingAddress}, ${order.city}`,
        currentLat: dest.lat,
        currentLng: dest.lng,
        etaText: 'Delivered',
        trackingHistory: updatedHistory,
      },
      include: { items: true },
    });

    emitToAdmin('order:status-changed', {
      orderId: updated.id,
      orderNumber: updated.orderNumber,
      orderStatus: 'delivered',
      event: 'customer-confirmed',
    });
    emitToOrderWatchers(updated.orderNumber, 'order:status-changed', {
      orderStatus: 'delivered',
      courierStatus: updated.courierStatus,
      returnLocked: true,
      customerConfirmedDeliveryAt: now.toISOString(),
      currentLat: dest.lat,
      currentLng: dest.lng,
      etaText: 'Delivered',
      trackingHistory: updatedHistory,
    });

    const settlement = await settleOrderDeliveryAndVendorCryptoPayouts(updated.id, 'customer');

    res.json({ order: updated, transactionReceipts: settlement?.receipts || [] });
  } catch (err) {
    next(err);
  }
}

// ---------- Admin ----------
async function adminListOrders(req, res, next) {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true,
        rider: { select: { id: true, fullName: true, phone: true, lastLat: true, lastLng: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ orders });
  } catch (err) {
    next(err);
  }
}

const statusSchema = z.object({
  orderStatus: z.enum(['received', 'preparing', 'out_for_delivery', 'delivered', 'cancelled', 'rejected']).optional(),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).optional(),
  courierStatus: z.enum(['booked', 'in_transit', 'delivered']).optional(),
});

async function updateOrderStatus(req, res, next) {
  try {
    const id = asId(req.params.id);
    const data = statusSchema.parse(req.body);
    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Order not found.' });

    const history = normalizeHistory(existing.trackingHistory);
    if (data.orderStatus && data.orderStatus !== existing.orderStatus) {
      history.push(
        buildTrackingEvent({
          stage: data.orderStatus,
          label: STAGE_LABELS[data.orderStatus] || data.orderStatus,
          note: `Status updated by admin to ${STAGE_LABELS[data.orderStatus] || data.orderStatus}.`,
          location: existing.currentLocationLabel || existing.city,
          lat: existing.currentLat,
          lng: existing.currentLng,
          actor: 'admin',
        })
      );
    }

    const order = await prisma.order.update({
      where: { id },
      data: { ...data, trackingHistory: history },
    });

    emitToAdmin('order:status-changed', { orderId: order.id, orderNumber: order.orderNumber, orderStatus: order.orderStatus });
    emitToOrderWatchers(order.orderNumber, 'order:status-changed', {
      orderStatus: order.orderStatus,
      paymentStatus: order.paymentStatus,
      courierStatus: order.courierStatus,
      trackingHistory: history,
    });
    if (order.orderStatus === 'delivered') {
      await settleOrderDeliveryAndVendorCryptoPayouts(order.id, 'admin');
    }
    res.json({ order });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

const trackingEventSchema = z.object({
  stage: z.string().min(2),
  label: z.string().optional(),
  note: z.string().optional(),
  location: z.string().optional(),
  lat: z.number().optional().nullable(),
  lng: z.number().optional().nullable(),
  etaText: z.string().optional().nullable(),
  orderStatus: z.enum(['received', 'preparing', 'out_for_delivery', 'delivered', 'cancelled', 'rejected']).optional(),
  courierStatus: z.enum(['booked', 'in_transit', 'delivered']).optional(),
  courierName: z.string().optional().nullable(),
  courierTrackingId: z.string().optional().nullable(),
  courierTrackingUrl: z.string().optional().nullable(),
  riderArrived: z.boolean().optional(),
});

async function addTrackingEvent(req, res, next) {
  try {
    const id = asId(req.params.id);
    const data = trackingEventSchema.parse(req.body);
    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Order not found.' });

    let nextLat = data.lat;
    let nextLng = data.lng;
    if ((nextLat == null || nextLng == null) && data.location) {
      const guessed = coordsForCity(data.location, data.stage === 'arrived_at_doorstep');
      if (CITY_COORDS[data.location.trim().toLowerCase()]) {
        nextLat = guessed.lat;
        nextLng = guessed.lng;
      }
    }
    if (data.stage === 'arrived_at_doorstep' && nextLat == null) {
      const dest = existing.destLat && existing.destLng
        ? { lat: existing.destLat, lng: existing.destLng }
        : coordsForCity(existing.city, true);
      nextLat = dest.lat;
      nextLng = dest.lng;
    }

    const event = buildTrackingEvent({
      stage: data.stage,
      label: data.label,
      note: data.note,
      location: data.location || existing.currentLocationLabel || existing.city,
      lat: nextLat ?? existing.currentLat,
      lng: nextLng ?? existing.currentLng,
      actor: 'admin',
    });

    const history = [...normalizeHistory(existing.trackingHistory), event];

    let mappedOrderStatus = data.orderStatus;
    if (!mappedOrderStatus) {
      if (data.stage === 'received') mappedOrderStatus = 'received';
      else if (data.stage === 'preparing') mappedOrderStatus = 'preparing';
      else if (['dispatched', 'in_transit', 'out_for_delivery', 'arrived_at_doorstep'].includes(data.stage)) mappedOrderStatus = 'out_for_delivery';
      else if (data.stage === 'delivered') mappedOrderStatus = 'delivered';
    }

    const arrived = data.riderArrived || data.stage === 'arrived_at_doorstep';
    const updateData = {
      trackingHistory: history,
      currentLocationLabel: event.location,
      ...(nextLat != null ? { currentLat: nextLat } : {}),
      ...(nextLng != null ? { currentLng: nextLng } : {}),
      ...(data.etaText !== undefined ? { etaText: data.etaText } : {}),
      ...(mappedOrderStatus ? { orderStatus: mappedOrderStatus } : {}),
      ...(data.courierStatus ? { courierStatus: data.courierStatus } : {}),
      ...(data.courierName !== undefined ? { courierName: data.courierName } : {}),
      ...(data.courierTrackingId !== undefined ? { courierTrackingId: data.courierTrackingId } : {}),
      ...(data.courierTrackingUrl !== undefined ? { courierTrackingUrl: data.courierTrackingUrl } : {}),
      ...(arrived && !existing.riderArrivedAt ? { riderArrivedAt: new Date() } : {}),
      ...(mappedOrderStatus === 'delivered' && !existing.deliveryConfirmedAt ? { deliveryConfirmedAt: new Date() } : {}),
    };

    const order = await prisma.order.update({ where: { id }, data: updateData, include: { items: true } });

    emitToAdmin('order:status-changed', { orderId: order.id, orderNumber: order.orderNumber, orderStatus: order.orderStatus });
    emitToOrderWatchers(order.orderNumber, 'order:status-changed', {
      orderStatus: order.orderStatus,
      courierStatus: order.courierStatus,
      courierName: order.courierName,
      courierTrackingId: order.courierTrackingId,
      courierTrackingUrl: order.courierTrackingUrl,
      currentLocationLabel: order.currentLocationLabel,
      currentLat: order.currentLat,
      currentLng: order.currentLng,
      etaText: order.etaText,
      riderArrived: arrived,
      trackingHistory: history,
    });
    if (order.currentLat != null && order.currentLng != null) {
      emitToOrderWatchers(order.orderNumber, 'order:location-updated', {
        lat: order.currentLat,
        lng: order.currentLng,
        location: order.currentLocationLabel,
        at: Date.now(),
      });
    }

    if (order.orderStatus === 'delivered') {
      await settleOrderDeliveryAndVendorCryptoPayouts(order.id, 'admin');
    }
    res.json({ order });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function deleteOrder(req, res, next) {
  try {
    const id = asId(req.params.id);
    await prisma.order.delete({ where: { id } });
    res.json({ success: true, message: 'Order deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createOrder,
  getOrderByNumber,
  myOrders,
  cancelOrder,
  customerConfirmDelivery,
  adminListOrders,
  updateOrderStatus,
  addTrackingEvent,
  deleteOrder,
};
