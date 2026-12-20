const router = require('express').Router();
const ctrl = require('../controllers/auraEcosystem.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

// Public / cross-module endpoints (Customer, NexVora, Rider, Portable USB Companion)
router.get('/state', ctrl.getPublicState);
router.post('/feedback', ctrl.submitFeedback);
router.post('/web-agent/plan', ctrl.createWebAgentPlan);
router.post('/desktop-agent/dispatch', ctrl.dispatchDesktopAction);
router.get('/desktop-agent/queue', ctrl.getDesktopQueue);
router.post('/instances/sync', ctrl.syncPortableInstance);
router.post('/product-studio/analyze', ctrl.analyzeProductAndQueue);
router.get('/queue', ctrl.listQueueJobs);
router.post('/queue/enqueue', ctrl.enqueueAutomationTask);

// Admin-protected ecosystem control endpoints
router.get('/admin/overview', requireAdmin, ctrl.getAdminOverview);
router.post('/admin/optimize', requireAdmin, ctrl.optimizeModel);
router.put('/admin/learning-config', requireAdmin, ctrl.updateLearningConfig);
router.post('/admin/instances/clone', requireAdmin, ctrl.cloneOrCreateInstance);
router.post('/admin/instances/migrate', requireAdmin, ctrl.migrateInstance);
router.put('/admin/scaling', requireAdmin, ctrl.updateScalingConfig);
router.post('/admin/creative/jobs', requireAdmin, ctrl.createCreativeJob);
router.put('/admin/creative/connectors', requireAdmin, ctrl.updateConnector);
router.put('/admin/alerts/settings', requireAdmin, ctrl.updateAlertSettings);
router.post('/admin/alerts/test', requireAdmin, ctrl.triggerTestOrderAlert);
router.patch('/admin/queue/config', requireAdmin, ctrl.updateQueueConfig);
router.post('/admin/queue/:id/retry', requireAdmin, ctrl.retryQueueJob);
router.post('/admin/queue/:id/cancel', requireAdmin, ctrl.cancelQueueJob);

module.exports = router;
