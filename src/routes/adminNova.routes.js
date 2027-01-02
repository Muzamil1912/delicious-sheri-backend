const router = require('express').Router();
const ctrl = require('../controllers/nova.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.use(requireAdmin);

router.get('/overview', ctrl.adminOverview);
router.get('/payout-health', ctrl.getPayoutHealth);
router.get('/users', ctrl.adminListUsers);
router.put('/users/:id/balance', ctrl.adminUpdateUserBalance);
router.put('/users/:id/wallet-toggle', ctrl.adminToggleUserWallet);
router.put('/users/:id/ad-rewards-toggle', ctrl.adminToggleUserAdRewardsVisibility);
router.post('/transfer', ctrl.adminTransfer);

router.get('/config', ctrl.adminGetConfig);
router.put('/config', ctrl.adminUpdateConfig);
router.get('/coin-metadata', ctrl.getCoinMetadata);
router.put('/coin-metadata', ctrl.adminUpdateCoinMetadata);
router.post('/ad-revenue/manage', ctrl.adminManageAdRevenue);

router.get('/sessions', ctrl.adminGetSessions);
router.post('/sessions/global', ctrl.adminToggleGlobalMining);
router.post('/sessions/:id/terminate', ctrl.adminTerminateSession);

router.get('/ledger', ctrl.adminGetLedger);

router.get('/withdrawals', ctrl.adminListWithdrawals);
router.put('/withdrawals/:id', ctrl.adminHandleWithdrawal);
router.get('/deposits', ctrl.adminListDeposits);
router.put('/deposits/:id', ctrl.adminHandleDeposit);

router.get('/products', ctrl.adminListProducts);
router.post('/products', ctrl.adminAddProduct);
router.delete('/products/:id', ctrl.adminDeleteProduct);

router.get('/ads', ctrl.adminListAds);
router.post('/ads', ctrl.adminAddAd);
router.put('/ads/:id', ctrl.adminUpdateAd);
router.delete('/ads/:id', ctrl.adminDeleteAd);

router.get('/surveys', ctrl.adminListSurveys);
router.post('/surveys', ctrl.adminAddSurvey);
router.delete('/surveys/:id', ctrl.adminDeleteSurvey);
router.get('/surveys/:surveyId/responses', ctrl.adminGetSurveyResponses);

router.post('/wallets', ctrl.adminAddExternalWallet);
router.put('/wallets/:id/toggle', ctrl.adminToggleExternalWallet);
router.delete('/wallets/:id', ctrl.adminDeleteExternalWallet);

router.get('/notifications', ctrl.adminListNotifications);
router.post('/notifications', ctrl.adminCreateNotification);
router.put('/notifications/:id', ctrl.adminUpdateNotification);
router.delete('/notifications/:id', ctrl.adminDeleteNotification);

module.exports = router;
