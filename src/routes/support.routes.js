const router = require('express').Router();
const ctrl = require('../controllers/support.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.post('/threads', ctrl.openThread);
router.get('/threads/mine', ctrl.listMine);
router.get('/threads/:id', ctrl.getThread);
router.post('/threads/:id/messages', ctrl.postMessage);

router.get('/admin/threads', requireAdmin, ctrl.adminList);
router.post('/admin/threads/:id/messages', requireAdmin, ctrl.postMessage);
router.patch('/admin/threads/:id/close', requireAdmin, ctrl.closeThread);

module.exports = router;
