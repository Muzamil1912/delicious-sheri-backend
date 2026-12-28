const router = require('express').Router();
const {
  DEFAULT_CONTRACT_TEXT,
  loadDb,
  saveDb,
  genId,
  evaluateContractAndBillingStatus,
  getUserPermissionsMap,
} = require('../config/store');
const { requireAuth, requireOwner } = require('../middleware/auth.middleware');
const { logActivity, getIo } = require('../services/securityGuardian');

const DAY_MS = 24 * 60 * 60 * 1000;

router.get('/my', requireAuth, (req, res) => {
  const billing = evaluateContractAndBillingStatus(req.user.id);
  return res.json({
    ok: true,
    ...billing,
  });
});

/**
 * Digital Agreement Workflow:
 * Sub-Admin accepts confidentiality & monitoring policy and digitally signs ->
 * Automatically activates their 1-Month (30-Day) Free Trial!
 */
router.post('/sign', requireAuth, (req, res) => {
  if (req.user.role !== 'sub_admin') {
    return res.status(400).json({ error: 'Only Sub-Admin accounts sign Sub-Admin contracts.' });
  }
  const { signedFullName, confidentialityAccepted, monitoringConsent } = req.body || {};
  if (!String(signedFullName || '').trim()) {
    return res.status(400).json({ error: 'Please type your full legal name to digitally sign.' });
  }
  if (!confidentialityAccepted || !monitoringConsent) {
    return res.status(400).json({
      error: 'You must accept both the confidentiality terms and Aura activity monitoring policy.',
    });
  }

  const db = loadDb();
  const now = new Date();
  const trialEnds = new Date(now.getTime() + 30 * DAY_MS);

  const existing = db.contracts[req.user.id] || {
    id: genId('ctr'),
    userId: req.user.id,
    contractVersion: 'v1.0',
    agreementText: DEFAULT_CONTRACT_TEXT,
    createdAt: now.toISOString(),
  };

  existing.signedFullName = String(signedFullName).trim();
  existing.confidentialityAccepted = true;
  existing.monitoringConsent = true;
  existing.status = 'trial_active';
  existing.signedAt = now.toISOString();
  existing.trialStartsAt = now.toISOString();
  existing.trialEndsAt = trialEnds.toISOString();
  existing.updatedAt = now.toISOString();
  db.contracts[req.user.id] = existing;

  const sub = db.subscriptions[req.user.id] || {
    id: genId('sub'),
    contractId: existing.id,
    userId: req.user.id,
    planCycleMonths: 1,
    billingModel: 'fixed',
    fixedFeeUsd: 49,
    revenueSharePercent: 0,
    autoSuspendOnExpiry: true,
    createdAt: now.toISOString(),
  };
  sub.paymentStatus = 'trial';
  sub.currentPeriodStart = now.toISOString();
  sub.currentPeriodEnd = trialEnds.toISOString();
  sub.updatedAt = now.toISOString();
  db.subscriptions[req.user.id] = sub;

  saveDb();

  logActivity({
    user: req.user,
    actionType: 'contract_signed',
    routePath: '/sub-admin/contract',
    details: { signedFullName: existing.signedFullName, trialEndsAt: existing.trialEndsAt },
  });

  return res.json({
    ok: true,
    message: 'Digital Contract signed! Your automatic 1-Month (30-Day) Free Trial is now active.',
    billing: evaluateContractAndBillingStatus(req.user.id),
  });
});

/**
 * Owner configures Sub-Admin Billing Plan (1, 2, or 3 months; Fixed Fee or Revenue Share %).
 */
router.put('/master/:userId/plan', requireAuth, requireOwner, (req, res) => {
  const { userId } = req.params;
  const {
    planCycleMonths = 1,
    billingModel = 'fixed',
    fixedFeeUsd = 49,
    revenueSharePercent = 0,
    autoSuspendOnExpiry = true,
  } = req.body || {};

  const cycle = [1, 2, 3].includes(Number(planCycleMonths)) ? Number(planCycleMonths) : 1;
  const model = ['fixed', 'revenue_share', 'hybrid'].includes(billingModel) ? billingModel : 'fixed';

  const db = loadDb();
  const target = db.users.find((u) => u.id === userId && u.role === 'sub_admin');
  if (!target) return res.status(404).json({ error: 'Sub-Admin not found.' });

  const sub = db.subscriptions[userId] || {
    id: genId('sub'),
    contractId: db.contracts[userId]?.id || genId('ctr'),
    userId,
    paymentStatus: 'trial',
    createdAt: new Date().toISOString(),
  };

  sub.planCycleMonths = cycle;
  sub.billingModel = model;
  sub.fixedFeeUsd = Math.max(0, Number(fixedFeeUsd) || 0);
  sub.revenueSharePercent = Math.min(100, Math.max(0, Number(revenueSharePercent) || 0));
  sub.autoSuspendOnExpiry = Boolean(autoSuspendOnExpiry);
  sub.updatedAt = new Date().toISOString();
  db.subscriptions[userId] = sub;
  saveDb();

  return res.json({ ok: true, billing: evaluateContractAndBillingStatus(userId) });
});

/**
 * Owner records a Subscription Payment for 1, 2, or 3 months -> Restores/Extends access immediately.
 */
router.post('/master/:userId/record-payment', requireAuth, requireOwner, (req, res) => {
  const { userId } = req.params;
  const { amountUsd, planCycleMonths } = req.body || {};

  const db = loadDb();
  const target = db.users.find((u) => u.id === userId && u.role === 'sub_admin');
  if (!target) return res.status(404).json({ error: 'Sub-Admin not found.' });

  const sub = db.subscriptions[userId];
  const contract = db.contracts[userId];
  if (!sub || !contract) return res.status(400).json({ error: 'No contract/subscription exists for this Sub-Admin.' });

  const months = [1, 2, 3].includes(Number(planCycleMonths)) ? Number(planCycleMonths) : sub.planCycleMonths || 1;
  const now = new Date();
  const nextEnd = new Date(now.getTime() + months * 30 * DAY_MS);

  sub.planCycleMonths = months;
  sub.paymentStatus = 'paid';
  sub.lastPaymentAt = now.toISOString();
  sub.lastPaymentAmountUsd = Number(amountUsd ?? sub.fixedFeeUsd ?? 0);
  sub.currentPeriodStart = now.toISOString();
  sub.currentPeriodEnd = nextEnd.toISOString();
  sub.updatedAt = now.toISOString();

  contract.status = 'active';
  contract.updatedAt = now.toISOString();

  target.isSuspended = false;
  target.suspensionReason = '';
  saveDb();

  const io = getIo();
  if (io) {
    io.to(`user:${userId}`).emit('rbac:permissions-updated', {
      permissions: getUserPermissionsMap(userId),
      isSuspended: false,
    });
  }

  return res.json({
    ok: true,
    message: `Recorded ${months}-month payment ($${sub.lastPaymentAmountUsd}). Access active until ${nextEnd.toDateString()}.`,
    billing: evaluateContractAndBillingStatus(userId),
  });
});

/**
 * Owner test/enforcement action: expire trial/cycle immediately to verify auto-suspension.
 */
router.post('/master/:userId/simulate-expiry', requireAuth, requireOwner, (req, res) => {
  const { userId } = req.params;
  const db = loadDb();
  const target = db.users.find((u) => u.id === userId && u.role === 'sub_admin');
  if (!target) return res.status(404).json({ error: 'Sub-Admin not found.' });

  const yesterday = new Date(Date.now() - DAY_MS).toISOString();
  if (db.contracts[userId]) db.contracts[userId].trialEndsAt = yesterday;
  if (db.subscriptions[userId]) db.subscriptions[userId].currentPeriodEnd = yesterday;
  saveDb();

  const billing = evaluateContractAndBillingStatus(userId);
  const io = getIo();
  if (io) {
    io.to(`user:${userId}`).emit('rbac:permissions-updated', {
      permissions: getUserPermissionsMap(userId),
      isSuspended: true,
      suspensionReason: billing.reason,
    });
  }

  return res.json({ ok: true, billing });
});

module.exports = router;
