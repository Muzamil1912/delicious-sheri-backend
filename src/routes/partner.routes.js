const router = require('express').Router();
const ctrl = require('../controllers/partner.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

// Public partner auth
router.post('/register', ctrl.registerPartner);
router.post('/login', ctrl.loginPartner);

// Partner self-service routes
router.get('/me', ctrl.requirePartner, ctrl.getPartnerMe);
router.put('/wallet', ctrl.requirePartner, ctrl.updatePartnerWallet);
router.post('/products', ctrl.requirePartner, ctrl.submitPartnerProduct);
router.get('/products', ctrl.requirePartner, ctrl.listPartnerProducts);
router.post('/ads', ctrl.requirePartner, ctrl.submitPartnerAd);
router.get('/ads', ctrl.requirePartner, ctrl.listPartnerAds);
router.get('/payouts', ctrl.requirePartner, ctrl.listPartnerPayouts);

// Admin approval workflow
router.get('/admin/pending', requireAdmin, ctrl.adminListPendingSubmissions);
router.patch('/admin/products/:id/review', requireAdmin, ctrl.adminReviewProduct);
router.patch('/admin/ads/:id/review', requireAdmin, ctrl.adminReviewAd);

module.exports = router;
