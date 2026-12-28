const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { z } = require('zod');
const {
  RBAC_ASSETS,
  DEFAULT_CONTRACT_TEXT,
  loadDb,
  saveDb,
  genId,
  sanitizeUser,
  getUserPermissionsMap,
  evaluateContractAndBillingStatus,
} = require('../config/store');
const { signAuthToken, requireAuth } = require('../middleware/auth.middleware');
const { logActivity } = require('../services/securityGuardian');

const registerSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(6).max(128),
  role: z.enum(['sub_admin', 'customer']).default('sub_admin'),
  preferredLang: z.string().min(2).max(12).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post('/register', (req, res) => {
  try {
    const data = registerSchema.parse(req.body);
    const db = loadDb();
    const email = data.email.toLowerCase().trim();

    if (db.users.some((u) => u.email === email)) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const now = new Date().toISOString();
    const user = {
      id: genId('usr'),
      fullName: data.fullName.trim(),
      email,
      passwordHash: bcrypt.hashSync(data.password, 10),
      role: data.role,
      preferredLang: data.preferredLang || 'en',
      isSuspended: false,
      suspensionReason: '',
      lastActiveRoute: data.role === 'sub_admin' ? '/sub-admin' : '/studio',
      lastSeenAt: now,
      createdAt: now,
    };

    db.users.push(user);

    // Sub-Admins ALWAYS start with ZERO enabled pages/features and a pending digital contract
    if (user.role === 'sub_admin') {
      db.permissions[user.id] = {};
      db.contracts[user.id] = {
        id: genId('ctr'),
        userId: user.id,
        contractVersion: 'v1.0',
        agreementText: DEFAULT_CONTRACT_TEXT,
        signedFullName: '',
        monitoringConsent: false,
        confidentialityAccepted: false,
        status: 'pending_signature',
        signedAt: null,
        trialStartsAt: null,
        trialEndsAt: null,
        createdAt: now,
        updatedAt: now,
      };
      db.subscriptions[user.id] = {
        id: genId('sub'),
        contractId: db.contracts[user.id].id,
        userId: user.id,
        planCycleMonths: 1,
        billingModel: 'fixed',
        fixedFeeUsd: 49,
        revenueSharePercent: 0,
        currentPeriodStart: null,
        currentPeriodEnd: null,
        lastPaymentAt: null,
        lastPaymentAmountUsd: 0,
        paymentStatus: 'trial',
        autoSuspendOnExpiry: true,
        createdAt: now,
        updatedAt: now,
      };
    }

    saveDb();

    logActivity({
      user,
      actionType: 'register',
      routePath: '/auth/register',
      details: { role: user.role },
      ipAddress: req.ip || '',
    });

    const token = signAuthToken(user);
    return res.status(201).json({
      ok: true,
      token,
      user: sanitizeUser(user),
      permissions: getUserPermissionsMap(user.id),
      assets: RBAC_ASSETS,
      billing: evaluateContractAndBillingStatus(user.id),
    });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0]?.message || 'Invalid registration data.' });
    }
    return res.status(500).json({ error: err.message || 'Registration failed.' });
  }
});

router.post('/login', (req, res) => {
  try {
    const data = loginSchema.parse(req.body);
    const db = loadDb();
    const email = data.email.toLowerCase().trim();
    const user = db.users.find((u) => u.email === email);

    if (!user || !bcrypt.compareSync(data.password, user.passwordHash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    user.lastSeenAt = new Date().toISOString();
    saveDb();

    logActivity({
      user,
      actionType: 'login',
      routePath: '/auth/login',
      ipAddress: req.ip || '',
    });

    const token = signAuthToken(user);
    return res.json({
      ok: true,
      token,
      user: sanitizeUser(user),
      permissions: getUserPermissionsMap(user.id),
      assets: RBAC_ASSETS,
      billing: evaluateContractAndBillingStatus(user.id),
    });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0]?.message || 'Invalid credentials format.' });
    }
    return res.status(500).json({ error: err.message || 'Login failed.' });
  }
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({
    ok: true,
    user: sanitizeUser(req.user),
    permissions: getUserPermissionsMap(req.user.id),
    assets: RBAC_ASSETS,
    billing: evaluateContractAndBillingStatus(req.user.id),
  });
});

module.exports = router;
