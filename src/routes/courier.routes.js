const router = require('express').Router();
const ctrl = require('../controllers/courier.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.get('/options', ctrl.publicOptions);
router.get('/', requireAdmin, ctrl.listCouriers);
router.post('/', requireAdmin, ctrl.createCourier);
router.put('/:id', requireAdmin, ctrl.updateCourier);
router.patch('/:id/authorize', requireAdmin, ctrl.authorizeCourier);

module.exports = router;
