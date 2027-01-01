const router = require('express').Router();
const prisma = require('../utils/db');
const { requireAdmin } = require('../middleware/adminAuth.middleware');
const {
  getAdSenseConfigStatus,
  saveAdSenseSettings,
  getAdSenseReport,
} = require('../services/adsenseAnalytics');

async function buildUnifiedAdAnalytics({ range = 'LAST_7_DAYS', includeGoogleReport = true } = {}) {
  const [ads, cfg] = await Promise.all([
    prisma.novaAd.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.novaConfig.findUnique({ where: { key: 'main' } }),
  ]);

  const adNetworksConfig =
    cfg?.adNetworksConfig && typeof cfg.adNetworksConfig === 'object' ? cfg.adNetworksConfig : {};

  const configStatus = await getAdSenseConfigStatus(adNetworksConfig);

  let googleReport = null;
  let googleError = null;
  let googleErrorCode = null;
  if (includeGoogleReport) {
    try {
      googleReport = await getAdSenseReport({ range });
    } catch (err) {
      googleError = err.message || 'Unable to load Google AdSense API report.';
      googleErrorCode = err.errorCode || 'ADSENSE_API_ERROR';
    }
  }

  let totalTrackedImpressions = 0;
  let totalTrackedClicks = 0;
  let totalEstimatedThirdPartyUsd = 0;

  const byNetwork = new Map();
  const byPlacement = new Map();

  const adBreakdown = ads.map((ad) => {
    const impressions = Number(ad.impressions || 0);
    const clicks = Number(ad.clicks || 0);
    const cpmRateUsd = Number(ad.cpmRateUsd || 2.5);
    const estUsd = Number(((impressions / 1000) * cpmRateUsd + clicks * 0.03).toFixed(4));
    const ctrPct = impressions > 0 ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;
    const networkName = String(ad.network || 'Third-Party Sponsor').trim() || 'Third-Party Sponsor';
    const placement = String(ad.position || 'middle').trim() || 'middle';
    const pages = Array.isArray(ad.displayPages) ? ad.displayPages : ['All'];

    totalTrackedImpressions += impressions;
    totalTrackedClicks += clicks;
    totalEstimatedThirdPartyUsd += estUsd;

    const netAcc = byNetwork.get(networkName) || {
      network: networkName,
      activeCount: 0,
      totalCount: 0,
      impressions: 0,
      clicks: 0,
      estimatedUsd: 0,
    };
    netAcc.totalCount += 1;
    if (ad.isActive) netAcc.activeCount += 1;
    netAcc.impressions += impressions;
    netAcc.clicks += clicks;
    netAcc.estimatedUsd = Number((netAcc.estimatedUsd + estUsd).toFixed(4));
    byNetwork.set(networkName, netAcc);

    const placeAcc = byPlacement.get(placement) || {
      placement,
      activeCount: 0,
      impressions: 0,
      clicks: 0,
      estimatedUsd: 0,
    };
    if (ad.isActive) placeAcc.activeCount += 1;
    placeAcc.impressions += impressions;
    placeAcc.clicks += clicks;
    placeAcc.estimatedUsd = Number((placeAcc.estimatedUsd + estUsd).toFixed(4));
    byPlacement.set(placement, placeAcc);

    return {
      id: ad.id,
      title: ad.title,
      network: networkName,
      mediaType: ad.mediaType,
      position: placement,
      displayPages: pages,
      targetUrl: ad.targetUrl || '',
      code: ad.code || '',
      imageUrl: ad.imageUrl || '',
      videoUrl: ad.videoUrl || '',
      cpmRateUsd,
      impressions,
      clicks,
      ctrPct,
      estimatedUsd: estUsd,
      isActive: Boolean(ad.isActive),
      createdAt: ad.createdAt,
    };
  });

  const googleEarningsUsd = Number(googleReport?.summary?.estimatedEarningsUsd || 0);
  const googleImpressions = Number(googleReport?.summary?.impressions || 0);
  const googleClicks = Number(googleReport?.summary?.clicks || 0);
  const googlePageViews = Number(googleReport?.summary?.pageViews || 0);

  return {
    ok: true,
    range,
    googleAdSense: {
      status: configStatus,
      report: googleReport,
      error: googleError,
      errorCode: googleErrorCode,
    },
    // Safe settings payload — never includes raw refresh tokens or client secrets.
    settings: {
      adsenseClientId: configStatus.publisherId,
      publisherId: configStatus.publisherId,
      adsenseDefaultSlotId: String(adNetworksConfig.adsenseDefaultSlotId || '').trim(),
      adsenseAutoAdsEnabled: adNetworksConfig.adsenseAutoAdsEnabled !== false,
      oauthClientId: configStatus.oauthClientId,
      hasClientSecret: configStatus.hasClientSecret,
      hasRefreshToken: configStatus.hasRefreshToken,
      maskedClientSecret: configStatus.maskedClientSecret,
      maskedRefreshToken: configStatus.maskedRefreshToken,
      credentialSources: configStatus.credentialSources,
      thirdPartyNetworks: Array.isArray(adNetworksConfig.thirdPartyNetworks)
        ? adNetworksConfig.thirdPartyNetworks
        : [],
      updatedAt: configStatus.updatedAt,
    },
    totals: {
      activeAdsCount: adBreakdown.filter((a) => a.isActive).length,
      totalAdsCount: adBreakdown.length,
      trackedImpressions: totalTrackedImpressions,
      trackedClicks: totalTrackedClicks,
      googlePageViews,
      combinedImpressions: totalTrackedImpressions + googleImpressions,
      combinedClicks: totalTrackedClicks + googleClicks,
      trackedEstimatedUsd: Number(totalEstimatedThirdPartyUsd.toFixed(4)),
      googleEarningsUsd,
      combinedEstimatedUsd: Number((totalEstimatedThirdPartyUsd + googleEarningsUsd).toFixed(4)),
    },
    byNetwork: Array.from(byNetwork.values()).sort((a, b) => b.estimatedUsd - a.estimatedUsd),
    byPlacement: Array.from(byPlacement.values()).sort((a, b) => b.impressions - a.impressions),
    ads: adBreakdown,
    fetchedAt: new Date().toISOString(),
  };
}

// Public-safe live ad & revenue summary for website dashboard (no secrets or OAuth internals)
router.get('/public-summary', async (req, res) => {
  try {
    const data = await buildUnifiedAdAnalytics({ range: 'LAST_7_DAYS', includeGoogleReport: true });
    return res.json({
      ok: true,
      publisherId: data.settings.adsenseClientId,
      googleConnected: Boolean(data.googleAdSense?.report?.configured && !data.googleAdSense?.error),
      totals: data.totals,
      byNetwork: data.byNetwork,
      byPlacement: data.byPlacement,
      activeAds: data.ads
        .filter((a) => a.isActive)
        .map(({ id, title, network, position, displayPages, impressions, clicks, ctrPct, estimatedUsd, targetUrl }) => ({
          id,
          title,
          network,
          position,
          displayPages,
          impressions,
          clicks,
          ctrPct,
          estimatedUsd,
          targetUrl,
        })),
      fetchedAt: data.fetchedAt,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || 'Unable to load ad analytics.' });
  }
});

// Admin-only routes below — strictly guarded by admin JWT authentication middleware.
router.use(requireAdmin);

router.get('/status', async (req, res) => {
  try {
    const status = await getAdSenseConfigStatus();
    return res.json({
      ok: true,
      ...status,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || 'Unable to check AdSense status.' });
  }
});

// Retrieve non-sensitive AdSense settings and masked credential status
router.get('/settings', async (req, res) => {
  try {
    const cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
    const adNetworksConfig =
      cfg?.adNetworksConfig && typeof cfg.adNetworksConfig === 'object' ? cfg.adNetworksConfig : {};
    const status = await getAdSenseConfigStatus(adNetworksConfig);
    return res.json({
      ok: true,
      settings: {
        adsenseClientId: status.publisherId,
        publisherId: status.publisherId,
        adsenseDefaultSlotId: String(adNetworksConfig.adsenseDefaultSlotId || '').trim(),
        adsenseAutoAdsEnabled: adNetworksConfig.adsenseAutoAdsEnabled !== false,
        oauthClientId: status.oauthClientId,
        hasClientSecret: status.hasClientSecret,
        hasRefreshToken: status.hasRefreshToken,
        maskedClientSecret: status.maskedClientSecret,
        maskedRefreshToken: status.maskedRefreshToken,
        credentialSources: status.credentialSources,
        thirdPartyNetworks: Array.isArray(adNetworksConfig.thirdPartyNetworks)
          ? adNetworksConfig.thirdPartyNetworks
          : [],
        updatedAt: status.updatedAt,
      },
      status,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || 'Failed to load AdSense settings.' });
  }
});

// Shared handler for both POST /api/admin/adsense/settings and PUT /api/admin/adsense/settings
async function handleSaveSettings(req, res) {
  try {
    const result = await saveAdSenseSettings(req.body || {});
    return res.json({
      ok: true,
      message: 'Google AdSense settings and OAuth credentials saved securely.',
      settings: result.settings,
      status: result.status,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err.message || 'Failed to save Google AdSense settings.',
    });
  }
}

router.post('/settings', handleSaveSettings);
router.put('/settings', handleSaveSettings);

// Shared handler for GET /api/admin/adsense/stats and GET /api/admin/adsense/report
async function handleGetStats(req, res) {
  try {
    const range = String(req.query.range || 'LAST_7_DAYS').trim().toUpperCase();
    const report = await getAdSenseReport({ range });
    return res.json(report);
  } catch (err) {
    const status = await getAdSenseConfigStatus().catch(() => ({
      configured: false,
      setupSteps: [],
      missingFields: [],
      missingEnvVars: [],
    }));
    const statusCode = Number(err.statusCode || 502);
    return res.status(statusCode).json({
      ok: false,
      configured: status.configured,
      errorCode: err.errorCode || 'ADSENSE_API_ERROR',
      error: err.message || 'Failed to fetch live Google AdSense metrics.',
      missingFields: status.missingFields || [],
      missingEnvVars: status.missingEnvVars || [],
      setupSteps: status.setupSteps || [],
    });
  }
}

router.get('/stats', handleGetStats);
router.get('/report', handleGetStats);

// Unified Google AdSense + Third-Party Ad Manager & Revenue Analytics
router.get('/unified-dashboard', async (req, res) => {
  try {
    const range = String(req.query.range || 'LAST_7_DAYS').trim().toUpperCase();
    const payload = await buildUnifiedAdAnalytics({ range, includeGoogleReport: true });
    return res.json(payload);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || 'Unable to load unified ad analytics.' });
  }
});

module.exports = router;
