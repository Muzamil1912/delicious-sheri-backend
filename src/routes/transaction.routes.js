const router = require('express').Router();
const ctrl = require('../controllers/transaction.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.get('/admin', requireAdmin, ctrl.listAdminTransactions);
router.get('/my', ctrl.listMyTransactions);
router.get('/receipt/:txRef', ctrl.getPublicReceipt);

module.exports = router;
