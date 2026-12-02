const { z } = require('zod');
const prisma = require('../utils/db');
const { creditWallet } = require('../utils/wallet');
const { asId } = require('../utils/ids');
const { emitToAdmin } = require('../realtime');
const { submitToBank } = require('../services/payments/bankPayout');
const { commissionSummary } = require('../services/commissionSplit');

// "Held Balance" is computed, not stored — it's every paid order's total,
// minus whatever's already been refunded, minus whatever's already been
// withdrawn. This keeps it always correct without a separate balance field
// that could drift out of sync.
async function getHeldBalance(req, res, next) {
  try {
    const paidOrders = await prisma.order.aggregate({
      where: { paymentStatus: 'paid' },
      _sum: { total: true },
    });
    const completedPayouts = await prisma.payout.aggregate({
      where: {
        status: { in: ['completed', 'cleared'] },
        NOT: { source: 'commission' },
      },
      _sum: { amount: true },
    });
    const grossHeld = paidOrders._sum.total || 0;
    const withdrawn = completedPayouts._sum.amount || 0;
    res.json({ heldBalance: grossHeld - withdrawn, grossPaid: grossHeld, totalWithdrawn: withdrawn });
  } catch (err) {
    next(err);
  }
}

// Refund a specific order — reverses its payment status and, for logged-in
// customers, credits the amount into their Delicious Sheri Wallet rather than
// attempting an external bank/card reversal (which needs the payment
// processor's own refund API and real credentials — see README's payment
// section for why that step can't be automated by this codebase alone).
async function refundOrder(req, res, next) {
  try {
    const orderId = asId(req.params.orderId);
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    if (order.paymentStatus !== 'paid') return res.status(400).json({ error: 'Only paid orders can be refunded.' });

    const updated = await prisma.order.update({ where: { id: orderId }, data: { paymentStatus: 'refunded', orderStatus: 'cancelled' } });

    if (order.userId) {
      await creditWallet('customer', order.userId, order.total, `Refund for order ${order.orderNumber}`, order.id);
    }

    res.json({ order: updated });
  } catch (err) {
    next(err);
  }
}

const withdrawSchema = z.object({
  amount: z.number().positive(),
  bankAccountTitle: z.string().min(2),
  bankAccountNumber: z.string().min(4),
  source: z.enum(['sales', 'commission']).optional(),
});

// Records a withdrawal request against the held balance. IMPORTANT: this does
// not move any real money — actually transferring funds to a bank account
// requires a licensed disbursement processor (e.g. Stripe Connect Payouts, or
// your bank's own transfer API) with your real account credentials. This
// endpoint gives you the bookkeeping (so held balance goes down correctly)
// and a "pending" record to mark "completed" once you've done the transfer
// yourself through your bank/processor.
async function requestWithdrawal(req, res, next) {
  try {
    const data = withdrawSchema.parse(req.body);
    const source = data.source || 'sales';
    if (source === 'commission') {
      const summary = await commissionSummary();
      const pending = await prisma.payout.aggregate({
        where: { source: 'commission', status: 'pending' },
        _sum: { amount: true },
      });
      const available = summary.available - (pending._sum.amount || 0);
      if (data.amount > available) {
        return res.status(400).json({ error: `Commission available to withdraw is Rs ${available.toFixed(0)}.` });
      }
    }
    const payout = await prisma.payout.create({
      data: {
        amount: data.amount,
        bankAccountTitle: data.bankAccountTitle,
        bankAccountNumber: data.bankAccountNumber,
        source,
        status: 'pending',
        statusLog: JSON.stringify([{ at: new Date().toISOString(), status: 'pending', note: 'Withdrawal requested.' }]),
      },
    });
    emitToAdmin('payout:updated', { payout });
    res.status(201).json({ payout });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function listPayouts(req, res, next) {
  try {
    const payouts = await prisma.payout.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ payouts });
  } catch (err) {
    next(err);
  }
}

async function markPayoutCompleted(req, res, next) {
  try {
    const id = asId(req.params.id);
    const payout = await prisma.payout.update({
      where: { id },
      data: { status: 'cleared', clearedAt: new Date() },
    });
    emitToAdmin('payout:updated', { payout });
    res.json({ payout });
  } catch (err) {
    next(err);
  }
}

async function approvePayout(req, res, next) {
  try {
    const id = asId(req.params.id);
    const existing = await prisma.payout.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Withdrawal not found.' });
    if (existing.status !== 'pending') return res.status(400).json({ error: 'Only a pending withdrawal can be approved.' });

    const bank = await submitToBank(existing);
    const payout = await prisma.payout.update({
      where: { id },
      data: {
        status: bank.status,
        bankReference: bank.bankReference,
        statusLog: bank.statusLog,
        approvedAt: new Date(),
        clearedAt: bank.clearedAt || null,
        note: bank.error || null,
      },
    });
    emitToAdmin('payout:updated', { payout });
    res.json({ payout });
  } catch (err) {
    next(err);
  }
}

async function getCommission(req, res, next) {
  try {
    const summary = await commissionSummary();
    const payouts = await prisma.payout.findMany({
      where: { source: 'commission' },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ ...summary, payouts });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getHeldBalance,
  refundOrder,
  requestWithdrawal,
  listPayouts,
  markPayoutCompleted,
  approvePayout,
  getCommission,
};
