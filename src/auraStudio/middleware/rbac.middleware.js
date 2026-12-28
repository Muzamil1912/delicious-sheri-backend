const {
  RBAC_ASSETS,
  getUserPermissionsMap,
  evaluateContractAndBillingStatus,
} = require('../config/store');
const { logActivity, triggerSecurityAlert } = require('../services/securityGuardian');

/**
 * Granular Page-Level & Micro-Feature RBAC Enforcement Middleware.
 *
 * Security guarantees:
 * 1. Master Owner always retains unrestricted override control across every page and micro-feature.
 * 2. Sub-Admins start with ZERO pages/features enabled until manually toggled ON by Owner.
 * 3. Active Digital Contract + valid 1-Month Free Trial or Paid 1/2/3-Month Subscription is enforced automatically.
 * 4. Any attempt by a Sub-Admin to access a disabled page/feature or tamper with restricted parameters
 *    is blocked (403), recorded in activity_logs, and triggers an immediate Aura Security Voice + Webhook Alert!
 */
function requireAssetFeature(assetId, featureKey = null) {
  return async (req, res, next) => {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const ipAddress = req.ip || req.headers['x-forwarded-for'] || '';
    const routePath = req.originalUrl || req.path || '';

    // 1. Master Owner Override — unrestricted access everywhere
    if (user.role === 'owner') {
      logActivity({
        user,
        actionType: featureKey ? 'owner_override_action' : 'owner_access',
        assetId,
        featureKey,
        routePath,
        ipAddress,
        isSuspicious: false,
      });
      return next();
    }

    // 2. Manual Owner Kill-Switch / Account Suspension Check
    if (user.isSuspended) {
      await triggerSecurityAlert({
        targetUser: user,
        severity: 'high',
        alertType: 'suspended_account_attempt',
        title: `Suspended Sub-Admin Tried Accessing ${assetId}`,
        voiceMessage: `Aura Security Alert! Suspended Sub-Admin ${user.fullName} attempted to access ${assetId}. Access was blocked.`,
        metadata: { assetId, featureKey, routePath, ipAddress },
      });
      return res.status(403).json({
        error: user.suspensionReason || 'Your account has been suspended by the Master Owner.',
        code: 'ACCOUNT_SUSPENDED',
      });
    }

    // 3. Digital Contract & 1-Month Free Trial / Subscription Expiry Enforcement
    if (user.role === 'sub_admin') {
      const billing = evaluateContractAndBillingStatus(user.id);
      if (!billing.allowed) {
        logActivity({
          user,
          actionType: 'blocked_contract_or_billing',
          assetId,
          featureKey,
          routePath,
          details: { code: billing.code },
          ipAddress,
          isSuspicious: true,
        });
        return res.status(403).json({
          error: billing.reason,
          code: billing.code,
        });
      }
    }

    // 4. Granular Page & Micro-Feature Permission Verification
    const perms = getUserPermissionsMap(user.id);
    const assetPerm = perms[assetId];
    const assetMeta = RBAC_ASSETS.find((a) => a.id === assetId);
    const assetLabel = assetMeta?.label || assetId;

    const pageAllowed = Boolean(assetPerm?.pageEnabled) && !Boolean(assetPerm?.ownerOverrideLocked);
    const featureAllowed = featureKey ? Boolean(assetPerm?.featureToggles?.[featureKey]) : true;

    if (!pageAllowed || !featureAllowed) {
      const reason = assetPerm?.ownerOverrideLocked
        ? `Page "${assetLabel}" is locked by Master Owner override.`
        : !pageAllowed
        ? `Page "${assetLabel}" is not assigned to your Sub-Admin workspace.`
        : `Micro-feature "${featureKey}" inside "${assetLabel}" is disabled by the Master Owner.`;

      logActivity({
        user,
        actionType: 'unauthorized_attempt',
        assetId,
        featureKey,
        routePath,
        details: { reason, bodyKeys: Object.keys(req.body || {}) },
        ipAddress,
        isSuspicious: true,
      });

      await triggerSecurityAlert({
        targetUser: user,
        severity: featureKey ? 'critical' : 'high',
        alertType: featureKey ? 'unauthorized_feature_tamper' : 'unauthorized_page_access',
        title: `Tamper Attempt: ${user.fullName} → ${assetLabel}${featureKey ? ` (${featureKey})` : ''}`,
        voiceMessage: `Attention Master Owner! Aura Security Guardian blocked ${user.fullName} from attempting unauthorized access to ${
          featureKey ? featureKey.replace(/_/g, ' ') : assetLabel
        }. Review live activity immediately.`,
        metadata: { assetId, featureKey, routePath, ipAddress },
      });

      return res.status(403).json({
        error: reason,
        code: 'RBAC_PERMISSION_DENIED',
        guardianNotified: true,
      });
    }

    // 5. Permitted — log continuous activity transparently
    logActivity({
      user,
      actionType: featureKey ? 'feature_action' : 'page_access',
      assetId,
      featureKey,
      routePath,
      details: { method: req.method },
      ipAddress,
      isSuspicious: false,
    });

    return next();
  };
}

module.exports = {
  requireAssetFeature,
};
