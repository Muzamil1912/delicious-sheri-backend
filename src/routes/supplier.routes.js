const router = require('express').Router();
const ctrl = require('../controllers/supplier.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.get('/demo-catalog', ctrl.demoCatalog);
router.get('/search', requireAdmin, ctrl.searchSuppliers);
router.post('/connect', requireAdmin, ctrl.connectSupplier);
router.patch('/:id/connection', requireAdmin, ctrl.updateConnection);
router.post('/:id/pull', requireAdmin, ctrl.pullProducts);
router.get('/queue', requireAdmin, ctrl.listQueue);
router.post('/imports/:id/approve', requireAdmin, ctrl.approveImport);
router.post('/imports/:id/reject', requireAdmin, ctrl.rejectImport);
router.patch('/products/:id/fulfillment', requireAdmin, ctrl.updateFulfillment);

module.exports = router;
