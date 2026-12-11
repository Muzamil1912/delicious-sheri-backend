const crypto = require('crypto');
const prisma = require('../utils/db');
const { emitTransactionCompleted } = require('../realtime');

const BLOCKED_POPUP_CATEGORIES = new Set([
  'mining',
  'ad_reward',
  'ad_mining',
  'ad_payout',
  'ad_retain',
  'reward',
  'bonus',
  'survey_reward',
  'vendor_payout',
  'rider_payout',
  'auto_payout',
  'boost_purchase',
  'hardware_purchase',
  'wallet_credit',
  'store_spend',
  'deposit',
  'withdrawal',
  'withdraw',
  'admin_debit',
  'admin_credit',
  'order_payment',
  'merchant_route',
]);

const ALLOWED_POPUP_CATEGORIES = new Set([
  'p2p_transfer',
  'manual_payment',
  'direct_payment',
]);

const BLOCKED_TX_REF_PREFIXES = [
  'MINE-',
  'ADPAY-',
  'RET-',
  'VND-',
  'RDR-PAY-',
  'BOOST-',
  'RIG-',
  'SHOP-',
  'DEP-',
  'WDR-',
  'ORD-',
  'NVX-ORD-',
  'MM-ORD-',
  'ADM-',
];

const AUTOMATED_TEXT_RE = /cloud\s*(ad-)?mining|cold\s*mining|background\s*cloud\s*mining|ad\s*bonus|ad\s*revenue\s*pool|auto\s*vendor\s*payout|delivery\s*fee\s*credited|platform\s*escrow|mining\s*node|recurring/i;

function generateTxRef(prefix = 'TX') {
  return `${prefix}-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
}

function isPopupEligibleReceipt(receipt) {
  if (!receipt || typeof receipt !== 'object') return false;
  const meta = receipt.meta && typeof receipt.meta === 'object' ? receipt.meta : {};

  if (receipt.popupEligible === false || meta.popupEligible === false || meta.suppressPopup === true || meta.automated === true) {
    return false;
  }

  const status = String(receipt.status || 'completed').trim().toLowerCase();
  if (status !== 'completed') return false;

  const category = String(receipt.category || receipt.type || '').trim().toLowerCase();
  if (BLOCKED_POPUP_CATEGORIES.has(category)) return false;

  const txRef = String(receipt.txRef || receipt.txHash || '').trim().toUpperCase();
  if (BLOCKED_TX_REF_PREFIXES.some((prefix) => txRef.startsWith(prefix))) return false;

  const combinedText = [receipt.title, receipt.sourceWallet, receipt.source, receipt.destinationWallet, receipt.destination, receipt.note]
    .filter(Boolean)
    .join(' ');
  if (AUTOMATED_TEXT_RE.test(combinedText)) return false;

  if (ALLOWED_POPUP_CATEGORIES.has(category)) return true;
  if (meta.isP2P === true || meta.isManualPayment === true || meta.popupEligible === true) return true;
  if ((category === 'coin_transfer' || category === 'transfer') && (txRef.startsWith('P2P-') || meta.transferType === 'p2p-transfer')) {
    return true;
  }

  return false;
}

function extractParties(row) {
  const meta = row?.meta && typeof row.meta === 'object' ? row.meta : {};
  const sender = meta.sender && typeof meta.sender === 'object' ? meta.sender : {};
  const recipient = meta.recipient && typeof meta.recipient === 'object' ? meta.recipient : {};

  return {
    senderName: sender.name || row?.senderName || null,
    senderEmail: sender.email || row?.senderEmail || null,
    senderWallet: sender.walletAddress || sender.wallet || row?.senderWallet || row?.sourceWallet || row?.source || null,
    recipientName: recipient.name || row?.recipientName || null,
    recipientEmail: recipient.email || row?.recipientEmail || null,
    recipientWallet: recipient.walletAddress || recipient.wallet || row?.recipientWallet || row?.destinationWallet || row?.destination || null,
  };
}

function formatReceipt(row) {
  if (!row) return null;
  const meta = row.meta && typeof row.meta === 'object' ? row.meta : null;
  const parties = extractParties(row);
  const base = {
    id: row.id,
    txRef: row.txRef,
    parentTxRef: meta?.parentTxRef || null,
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
    senderName: parties.senderName,
    senderEmail: parties.senderEmail,
    senderWallet: parties.senderWallet,
    recipientName: parties.recipientName,
    recipientEmail: parties.recipientEmail,
    recipientWallet: parties.recipientWallet,
    isP2P: Boolean(meta?.isP2P || row.category === 'p2p_transfer'),
    isManualPayment: Boolean(meta?.isManualPayment || row.category === 'manual_payment' || row.category === 'direct_payment'),
    orderId: row.orderId || null,
    orderNumber: row.orderNumber || null,
    userId: row.userId || null,
    userEmail: row.userEmail || null,
    riderId: row.riderId || null,
    vendorId: row.vendorId || null,
    novaAccountId: row.novaAccountId || null,
    onChainTxHash: row.onChainTxHash || null,
    note: row.note || null,
    meta,
    timestamp: (row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt || Date.now())).toISOString(),
  };
  base.popupEligible = isPopupEligibleReceipt(base);
  return base;
}

/**
 * Persists a unified PlatformTransaction record and ONLY broadcasts
 * `transaction:completed` pop-up events for intentional P2P / direct manual
 * person-to-person transactions (never automated rewards, mining, or recurring payouts).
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
        meta: payload.meta,
      },
      create: payload,
    });
  } catch {
    created = await db.platformTransaction.create({
      data: { ...payload, txRef: generateTxRef('TX') },
    });
  }

  const receipt = formatReceipt(created);
  const shouldBroadcastPopup = targets.broadcastPopup !== false && receipt.popupEligible;

  if (shouldBroadcastPopup) {
    const resolvedTargets = {
      admin: targets.admin === true,
      orderNumber: targets.orderNumber || undefined,
      userIds: Array.from(new Set([...(targets.userIds || []), payload.userId].filter(Boolean))),
      emails: Array.from(new Set([...(targets.emails || []), payload.userEmail].filter(Boolean))),
      riderIds: Array.from(new Set([...(targets.riderIds || []), payload.riderId].filter(Boolean))),
      vendorIds: Array.from(new Set([...(targets.vendorIds || []), payload.vendorId].filter(Boolean))),
      novaAccountIds: Array.from(new Set([...(targets.novaAccountIds || []), payload.novaAccountId].filter(Boolean))),
    };

    emitTransactionCompleted(resolvedTargets, receipt);
  }
  return receipt;
}

module.exports = {
  generateTxRef,
  isPopupEligibleReceipt,
  formatReceipt,
  recordAndBroadcastTransaction,
};
