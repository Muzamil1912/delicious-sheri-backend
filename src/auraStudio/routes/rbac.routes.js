const router = require('express').Router();
const {
  RBAC_ASSETS,
  loadDb,
  saveDb,
  genId,
  sanitizeUser,
  getUserPermissionsMap,
  evaluateContractAndBillingStatus,
} = require('../config/store');
const { requireAuth, requireOwner } = require('../middleware/auth.middleware');
const { requireAssetFeature } = require('../middleware/rbac.middleware');
const { logActivity, triggerSecurityAlert, getIo } = require('../services/securityGuardian');

// ============================================================================
// ISOLATED MASTER OWNER CONTROL PANEL ROUTES (Invisible to Sub-Admins)
// ============================================================================

router.get('/master/overview', requireAuth, requireOwner, (req, res) => {
  const db = loadDb();
  const subAdmins = db.users
    .filter((u) => u.role === 'sub_admin')
    .map((u) => {
      const billing = evaluateContractAndBillingStatus(u.id);
      const perms = getUserPermissionsMap(u.id);
      const enabledPagesCount = Object.values(perms).filter((p) => p.pageEnabled).length;
      const lastSeenMs = u.lastSeenAt ? new Date(u.lastSeenAt).getTime() : 0;
      const isOnline = Date.now() - lastSeenMs < 5 * 60 * 1000;
      return {
        ...sanitizeUser(u),
        isOnline,
        enabledPagesCount,
        permissions: perms,
        billing,
      };
    });

  return res.json({
    ok: true,
    assets: RBAC_ASSETS,
    subAdmins,
    activityLogs: db.activityLogs.slice(0, 100),
    securityAlerts: db.securityAlerts.slice(0, 50),
    unreadAlertCount: db.securityAlerts.filter((a) => !a.acknowledged).length,
    verificationSnapshots: db.verificationSnapshots.slice(0, 20),
  });
});

/**
 * Granular Page-by-Page & Micro-Feature ON/OFF Toggle by Master Owner.
 */
router.put('/master/sub-admins/:userId/asset/:assetId', requireAuth, requireOwner, (req, res) => {
  const { userId, assetId } = req.params;
  const { pageEnabled, featureToggles, ownerOverrideLocked } = req.body || {};

  const db = loadDb();
  const target = db.users.find((u) => u.id === userId && u.role === 'sub_admin');
  if (!target) {
    return res.status(404).json({ error: 'Sub-Admin account not found.' });
  }
  const assetDef = RBAC_ASSETS.find((a) => a.id === assetId);
  if (!assetDef) {
    return res.status(404).json({ error: 'Unknown RBAC page/asset.' });
  }

  if (!db.permissions[userId]) db.permissions[userId] = {};
  const existing = db.permissions[userId][assetId] || {
    pageEnabled: false,
    featureToggles: {},
    ownerOverrideLocked: false,
  };

  const nextToggles = { ...(existing.featureToggles || {}) };
  if (featureToggles && typeof featureToggles === 'object') {
    for (const f of assetDef.microFeatures) {
      if (featureToggles[f.key] !== undefined) {
        nextToggles[f.key] = Boolean(featureToggles[f.key]);
      }
    }
  }

  // If page is turned OFF, disable micro-features cleanly unless explicitly re-enabled later
  const nextPageEnabled = pageEnabled !== undefined ? Boolean(pageEnabled) : existing.pageEnabled;

  db.permissions[userId][assetId] = {
    pageEnabled: nextPageEnabled,
    featureToggles: nextToggles,
    ownerOverrideLocked:
      ownerOverrideLocked !== undefined ? Boolean(ownerOverrideLocked) : Boolean(existing.ownerOverrideLocked),
    updatedBy: req.user.id,
    updatedAt: new Date().toISOString(),
  };

  saveDb();

  logActivity({
    user: req.user,
    actionType: 'owner_rbac_toggle',
    assetId,
    routePath: req.originalUrl,
    details: { targetEmail: target.email, pageEnabled: nextPageEnabled, featureToggles: nextToggles },
  });

  const updatedPerms = getUserPermissionsMap(userId);
  const io = getIo();
  if (io) {
    io.to(`user:${userId}`).emit('rbac:permissions-updated', {
      permissions: updatedPerms,
      isSuspended: target.isSuspended,
    });
  }

  return res.json({
    ok: true,
    userId,
    assetId,
    permissions: updatedPerms,
  });
});

/**
 * Instant Master Override Kill-Switch (Suspend or Restore Sub-Admin immediately).
 */
router.post('/master/sub-admins/:userId/suspend', requireAuth, requireOwner, (req, res) => {
  const { userId } = req.params;
  const { suspended = true, reason = 'Disabled by Master Owner override.' } = req.body || {};

  const db = loadDb();
  const target = db.users.find((u) => u.id === userId && u.role === 'sub_admin');
  if (!target) return res.status(404).json({ error: 'Sub-Admin not found.' });

  target.isSuspended = Boolean(suspended);
  target.suspensionReason = target.isSuspended ? String(reason) : '';
  saveDb();

  logActivity({
    user: req.user,
    actionType: target.isSuspended ? 'owner_kill_switch' : 'owner_restore_access',
    routePath: req.originalUrl,
    details: { targetEmail: target.email, reason: target.suspensionReason },
  });

  const io = getIo();
  if (io) {
    io.to(`user:${userId}`).emit('rbac:permissions-updated', {
      permissions: getUserPermissionsMap(userId),
      isSuspended: target.isSuspended,
      suspensionReason: target.suspensionReason,
    });
  }

  return res.json({ ok: true, user: sanitizeUser(target) });
});

router.post('/master/alerts/:alertId/ack', requireAuth, requireOwner, (req, res) => {
  const db = loadDb();
  const alert = db.securityAlerts.find((a) => a.id === req.params.alertId);
  if (!alert) return res.status(404).json({ error: 'Alert not found.' });
  alert.acknowledged = true;
  alert.acknowledgedAt = new Date().toISOString();
  saveDb();
  return res.json({ ok: true, alert });
});

router.post('/master/alerts/test-webhook', requireAuth, requireOwner, async (req, res) => {
  const alert = await triggerSecurityAlert({
    targetUser: req.user,
    severity: 'medium',
    alertType: 'guardian_self_test',
    title: 'Aura Security Guardian Test Alert',
    voiceMessage:
      'Aura Security Guardian is online and actively protecting your Master Admin workspace. Voice alerts and webhook hooks are operational.',
    metadata: { triggeredBy: req.user.email, test: true },
  });
  return res.json({ ok: true, alert });
});

// ============================================================================
// CONTINUOUS TELEMETRY & CONSENT VERIFICATION SNAPSHOTS
// ============================================================================

router.post('/telemetry', requireAuth, (req, res) => {
  const { actionType = 'click', assetId = null, featureKey = null, routePath = '', details = {} } = req.body || {};
  const entry = logActivity({
    user: req.user,
    actionType: String(actionType),
    assetId,
    featureKey,
    routePath: String(routePath),
    details: details && typeof details === 'object' ? details : {},
    ipAddress: req.ip || '',
  });
  return res.json({ ok: true, entry });
});

router.post('/verification-snapshot', requireAuth, (req, res) => {
  const { routePath = '/sub-admin', snapshotData = '' } = req.body || {};
  const db = loadDb();
  const contract = db.contracts[req.user.id];

  if (req.user.role === 'sub_admin' && (!contract || !contract.monitoringConsent)) {
    return res.status(403).json({
      error: 'Verification snapshots require signed monitoring consent in your digital contract.',
    });
  }

  const snap = {
    id: genId('snap'),
    userId: req.user.id,
    userEmail: req.user.email,
    userName: req.user.fullName,
    routePath: String(routePath),
    consentSigned: true,
    snapshotData: String(snapshotData).slice(0, 350000),
    createdAt: new Date().toISOString(),
  };

  db.verificationSnapshots.unshift(snap);
  if (db.verificationSnapshots.length > 30) {
    db.verificationSnapshots = db.verificationSnapshots.slice(0, 30);
  }
  saveDb();

  const io = getIo();
  if (io) io.to('owner:guardian').emit('guardian:snapshot', snap);

  return res.status(201).json({ ok: true, snapshot: snap });
});

// ============================================================================
// GRANULAR RBAC-PROTECTED WORKSPACE ENDPOINTS (Demonstrates Live Enforcement)
// ============================================================================

router.get('/workspace/products', requireAuth, requireAssetFeature('products', 'view_products'), (req, res) => {
  const db = loadDb();
  return res.json({ ok: true, products: db.demoProducts });
});

router.post('/workspace/products', requireAuth, requireAssetFeature('products', 'create_product'), (req, res) => {
  const { name, priceUsd = 0, stock = 10, category = 'General' } = req.body || {};
  if (!String(name || '').trim()) return res.status(400).json({ error: 'Product name is required.' });
  const db = loadDb();
  const item = {
    id: genId('prod'),
    name: String(name).trim(),
    priceUsd: Number(priceUsd) || 0,
    stock: Number(stock) || 0,
    category: String(category || 'General'),
  };
  db.demoProducts.unshift(item);
  saveDb();
  return res.status(201).json({ ok: true, product: item });
});

router.patch('/workspace/products/:id/price', requireAuth, requireAssetFeature('products', 'edit_price'), (req, res) => {
  const db = loadDb();
  const item = db.demoProducts.find((p) => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Product not found.' });
  item.priceUsd = Number(req.body?.priceUsd ?? item.priceUsd);
  saveDb();
  return res.json({ ok: true, product: item });
});

router.delete('/workspace/products/:id', requireAuth, requireAssetFeature('products', 'delete_product'), (req, res) => {
  const db = loadDb();
  db.demoProducts = db.demoProducts.filter((p) => p.id !== req.params.id);
  saveDb();
  return res.json({ ok: true });
});

router.get('/workspace/orders', requireAuth, requireAssetFeature('orders', 'view_orders'), (req, res) => {
  const db = loadDb();
  return res.json({ ok: true, orders: db.demoOrders });
});

router.patch('/workspace/orders/:id/status', requireAuth, requireAssetFeature('orders', 'update_status'), (req, res) => {
  const db = loadDb();
  const order = db.demoOrders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  order.status = String(req.body?.status || order.status);
  saveDb();
  return res.json({ ok: true, order });
});

router.get('/workspace/analytics', requireAuth, requireAssetFeature('analytics', 'view_overview'), (req, res) => {
  const db = loadDb();
  return res.json({
    ok: true,
    overview: {
      totalProjects: db.studioProjects.length,
      totalOrders: db.demoOrders.length,
      totalProducts: db.demoProducts.length,
      activeSubAdmins: db.users.filter((u) => u.role === 'sub_admin' && !u.isSuspended).length,
    },
  });
});

module.exports = router;
