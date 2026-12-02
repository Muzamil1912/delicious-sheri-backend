const prisma = require('../utils/db');
const { creditWallet } = require('../utils/wallet');

// Records the three-way split for a paid order: supplier cost, rider delivery
// fee, and the platform's remaining commission. Safe to call more than once.
async function recordCommissionSplit(orderId) {
  const existing = await prisma.commissionEntry.findUnique({ where: { orderId } });
  if (existing) return existing;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } } },
  });
  if (!order) return null;

  let supplierShare = 0;
  let known = 0;
  for (const item of order.items) {
    const cost = item.product?.costPrice || item.product?.dropshipCost || 0;
    const margin = item.product?.marginAmount;
    supplierShare += cost * item.quantity;
    if (margin != null) known += (cost + margin) * item.quantity;
    else known += item.price * item.quantity;
  }

  const riderShare = (order.deliveryFee || 0) + (order.cargoFee || 0);
  const platformShare = Math.max(0, Math.round((order.total - supplierShare - riderShare) * 100) / 100);
  const riderCreditStatus = riderShare <= 0 ? 'none' : 'pending';

  const entry = await prisma.commissionEntry.create({
    data: {
      orderId: order.id,
      orderNumber: order.orderNumber,
      supplierShare,
      riderShare,
      platformShare,
      riderId: order.riderId || null,
      riderCreditStatus,
      note: known ? null : 'Split recorded from order totals.',
    },
  });

  if (order.riderId && riderShare > 0) {
    await creditRiderShare(order.id, order.riderId);
    return prisma.commissionEntry.findUnique({ where: { orderId } });
  }
  return entry;
}

async function creditRiderShare(orderId, riderId) {
  const entry = await prisma.commissionEntry.findUnique({ where: { orderId } });
  if (!entry || entry.riderShare <= 0 || entry.riderCreditStatus === 'credited') return entry;
  await creditWallet('rider', riderId, entry.riderShare, `Delivery share for order ${entry.orderNumber}`, orderId);
  return prisma.commissionEntry.update({
    where: { orderId },
    data: { riderId, riderCreditStatus: 'credited' },
  });
}

async function commissionSummary() {
  const entries = await prisma.commissionEntry.findMany();
  const earned = entries.reduce((sum, entry) => sum + entry.platformShare, 0);
  const withdrawn = await prisma.payout.aggregate({
    where: { source: 'commission', status: { in: ['cleared', 'submitted_to_bank', 'approved'] } },
    _sum: { amount: true },
  });
  const reserved = withdrawn._sum.amount || 0;
  return {
    earned,
    reserved,
    available: Math.max(0, earned - reserved),
    supplierShare: entries.reduce((sum, entry) => sum + entry.supplierShare, 0),
    riderShare: entries.reduce((sum, entry) => sum + entry.riderShare, 0),
    entries: entries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 50),
  };
}

module.exports = { recordCommissionSplit, creditRiderShare, commissionSummary };
