const { loadDb, saveDb, genId } = require('../config/store');

let ioInstance = null;

function bindSocketIo(io) {
  ioInstance = io;
}

function getIo() {
  return ioInstance;
}

/**
 * Continuous Sub-Admin & Platform Activity Logger.
 * Tracks clicks, route navigation, edits, parameter changes, and unauthorized attempts.
 */
function logActivity({
  user,
  actionType,
  assetId = null,
  featureKey = null,
  routePath = '',
  details = {},
  ipAddress = '',
  isSuspicious = false,
}) {
  const db = loadDb();
  const now = new Date().toISOString();

  const entry = {
    id: genId('act'),
    userId: user?.id || null,
    userEmail: user?.email || 'anonymous',
    userName: user?.fullName || 'Anonymous',
    userRole: user?.role || 'guest',
    actionType,
    assetId,
    featureKey,
    routePath,
    details,
    ipAddress,
    isSuspicious: Boolean(isSuspicious),
    createdAt: now,
  };

  db.activityLogs.unshift(entry);
  if (db.activityLogs.length > 500) {
    db.activityLogs = db.activityLogs.slice(0, 500);
  }

  if (user?.id) {
    const dbUser = db.users.find((u) => u.id === user.id);
    if (dbUser) {
      if (routePath) dbUser.lastActiveRoute = routePath;
      dbUser.lastSeenAt = now;
    }
  }

  saveDb();

  // Stream live telemetry exclusively to the Master Owner's isolated Socket.IO room
  if (ioInstance) {
    ioInstance.to('owner:guardian').emit('guardian:activity', entry);
  }

  return entry;
}

/**
 * Dispatches optional external Push / SMS / Call alert webhooks (e.g., Twilio, n8n, Firebase Push).
 */
async function dispatchAlertWebhooks(alert) {
  const webhookUrl = String(process.env.ALERT_WEBHOOK_URL || '').trim();
  const ownerPhone = String(process.env.OWNER_ALERT_PHONE || '').trim();

  const status = {
    realtimeSocket: ioInstance ? 'delivered' : 'standby',
    voiceAlertReady: true,
    webhook: webhookUrl ? 'pending' : 'not_configured',
    smsCallTarget: ownerPhone || 'not_configured',
  };

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.ALERT_WEBHOOK_SECRET
            ? { 'x-aura-webhook-secret': process.env.ALERT_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify({
          event: 'aura_security_tamper_alert',
          severity: alert.severity,
          title: alert.title,
          voiceMessage: alert.voiceMessage,
          targetEmail: alert.targetEmail,
          ownerPhone,
          metadata: alert.metadata,
          timestamp: alert.createdAt,
        }),
      });
      status.webhook = response.ok ? 'dispatched' : `http_${response.status}`;
    } catch (err) {
      status.webhook = `error:${err.message}`;
    }
  }

  return status;
}

/**
 * Aura Security Guardian — Anomaly / Tamper Alert Trigger.
 * Persists alert, speaks voice warning to Owner via Socket.IO, and triggers Push/SMS/Call webhooks.
 */
async function triggerSecurityAlert({
  targetUser,
  severity = 'high',
  alertType = 'unauthorized_attempt',
  title,
  voiceMessage,
  metadata = {},
}) {
  const db = loadDb();
  const now = new Date().toISOString();

  const alert = {
    id: genId('sec'),
    targetUserId: targetUser?.id || null,
    targetEmail: targetUser?.email || 'unknown',
    targetName: targetUser?.fullName || 'Unknown User',
    severity,
    alertType,
    title: title || 'Unauthorized Activity Detected',
    voiceMessage:
      voiceMessage ||
      `Aura Security Alert! ${targetUser?.fullName || 'A Sub-Admin'} attempted an unauthorized action. Access has been blocked immediately.`,
    metadata,
    webhookStatus: {},
    acknowledged: false,
    acknowledgedAt: null,
    createdAt: now,
  };

  alert.webhookStatus = await dispatchAlertWebhooks(alert);
  db.securityAlerts.unshift(alert);
  if (db.securityAlerts.length > 200) {
    db.securityAlerts = db.securityAlerts.slice(0, 200);
  }
  saveDb();

  // Real-time alert push strictly to the isolated Owner Guardian room
  if (ioInstance) {
    ioInstance.to('owner:guardian').emit('guardian:alert', alert);
  }

  return alert;
}

module.exports = {
  bindSocketIo,
  getIo,
  logActivity,
  triggerSecurityAlert,
};
