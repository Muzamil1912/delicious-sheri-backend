const crypto = require('crypto');
const prisma = require('../utils/db');
const { emitTransactionCompleted } = require('../realtime');

function generateTxRef(prefix = 'TX') {
  return `${prefix}-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
}

function formatReceipt(row) {
  if (!row) return null;
  return {
    id: row.id,
    txRef: row.txRef,
    category: row.category,
    module: row.module,
    title: row.title,
    amount: Number(row.amount || 0),
    currency: row.currency || 'NVX',
    secondaryAmount: row.secondaryAmount != null ? Number(row.secondaryAmount) : null,
    secondaryCurrency: row.secondaryCurrency || null,
    status: row.status || 'completed',
    paymentMethod: row.paymentMethod || null,
    walletType: row.walletType || null,
    sourceWallet: row.sourceWallet || null,
    destinationWallet: row.destinationWallet || null,
    orderId: row.orderId || null,
    orderNumber: row.orderNumber || null,
    userId: row.userId || null,
    userEmail: row.userEmail || null,
    riderId: row.riderId || null,
    vendorId: row.vendorId || null,
    novaAccountId: row.novaAccountId || null,
    onChainTxHash: row.onChainTxHash || null,
    note: row.note || null,
    meta: row.meta || null,
    timestamp: (row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt || Date.now())).toISOString(),
  };
}

/**
 * Persists a unified PlatformTransaction record and immediately broadcasts
 * `transaction:completed` over Socket.IO to every involved user/room.
 */
async function recordAndBroadcastTransaction(input = {}, targets = {}, txClient = null) {
  const db = txClient || prisma;
  const txRef = String(input.txRef || input.onChainTxHash || generateTxRef('TX')).trim();
  const payload = {
    txRef,
    category: String(input.category || 'coin_transfer'),
    module: String(input.module || 'customer'),
    title: String(input.title || 'Transaction Completed'),
    amount: Number(input.amount || 0),
    currency: String(input.currency || 'NVX'),
    secondaryAmount: input.secondaryAmount != null ? Number(input.secondaryAmount) : null,
    secondaryCurrency: input.secondaryCurrency || null,
    status: String(input.status || 'completed'),
    paymentMethod: input.paymentMethod || null,
    walletType: input.walletType || null,
    sourceWallet: input.sourceWallet || null,
    destinationWallet: input.destinationWallet || null,
    orderId: input.orderId || null,
    orderNumber: input.orderNumber || null,
    userId: input.userId || null,
    userEmail: input.userEmail ? String(input.userEmail).trim().toLowerCase() : null,
    riderId: input.riderId || null,
    vendorId: input.vendorId || null,
    novaAccountId: input.novaAccountId || null,
    onChainTxHash: input.onChainTxHash || txRef,
    note: input.note || null,
    meta: input.meta || null,
  };

  let created;
  try {
    created = await db.platformTransaction.upsert({
      where: { txRef },
      update: {
        status: payload.status,
        note: payload.note,
        onChainTxHash: payload.onChainTxHash,
      },
      create: payload,
    });
  } catch {
    created = await db.platformTransaction.create({
      data: { ...payload, txRef: generateTxRef('TX') },
    });
  }

  const receipt = formatReceipt(created);
  const resolvedTargets = {
    admin: targets.admin !== false,
    orderNumber: targets.orderNumber || payload.orderNumber || undefined,
    userIds: Array.from(new Set([...(targets.userIds || []), payload.userId].filter(Boolean))),
    emails: Array.from(new Set([...(targets.emails || []), payload.userEmail].filter(Boolean))),
    riderIds: Array.from(new Set([...(targets.riderIds || []), payload.riderId].filter(Boolean))),
    vendorIds: Array.from(new Set([...(targets.vendorIds || []), payload.vendorId].filter(Boolean))),
    novaAccountIds: Array.from(new Set([...(targets.novaAccountIds || []), payload.novaAccountId].filter(Boolean))),
  };

  emitTransactionCompleted(resolvedTargets, receipt);
  return receipt;
}

module.exports = {
  generateTxRef,
  formatReceipt,
  recordAndBroadcastTransaction,
};
