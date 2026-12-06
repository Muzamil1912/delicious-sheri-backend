const router = require('express').Router();
const ctrl = require('../controllers/courier.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.get('/options', ctrl.publicOptions);
router.get('/settings', requireAdmin, ctrl.getShippingSettings);
router.put('/settings', requireAdmin, ctrl.updateShippingSettings);
router.get('/', requireAdmin, ctrl.listCouriers);
router.post('/', requireAdmin, ctrl.createCourier);
router.put('/:id', requireAdmin, ctrl.updateCourier);
router.patch('/:id/authorize', requireAdmin, ctrl.authorizeCourier);
router.delete('/:id', requireAdmin, ctrl.deleteCourier);

module.exports = router;
