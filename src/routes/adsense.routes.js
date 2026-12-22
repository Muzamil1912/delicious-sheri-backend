const router = require('express').Router();
const { requireAdmin } = require('../middleware/adminAuth.middleware');
const { getAdSenseConfigStatus, getAdSenseReport } = require('../services/adsenseAnalytics');

router.use(requireAdmin);

// Returns non-secret AdSense API configuration status and setup checklist
router.get('/status', (req, res) => {
  return res.json({
    ok: true,
    ...getAdSenseConfigStatus(),
  });
});

// Fetches authentic live Google AdSense Management API v2 report data
router.get('/report', async (req, res) => {
  try {
    const range = String(req.query.range || 'LAST_7_DAYS').trim().toUpperCase();
    const report = await getAdSenseReport({ range });
    return res.json(report);
  } catch (err) {
    const statusCode = Number(err.statusCode || 502);
    return res.status(statusCode).json({
      ok: false,
      configured: getAdSenseConfigStatus().configured,
      error: err.message || 'Failed to load live Google AdSense report.',
      setupSteps: getAdSenseConfigStatus().setupSteps,
    });
  }
});

module.exports = router;
