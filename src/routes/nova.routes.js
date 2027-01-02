const router = require('express').Router();
const ctrl = require('../controllers/nova.controller');
const { requireNovaUser } = require('../middleware/novaAuth.middleware');

// Public config, coin metadata & ads
router.get('/config', ctrl.getPublicConfig);
router.get('/users/config', ctrl.getPublicConfig);
router.get('/payout-health', ctrl.getPayoutHealth);
router.get('/coin-metadata', ctrl.getCoinMetadata);
router.get('/ads', ctrl.getPageAds);
router.get('/users/ads/:page', ctrl.getPageAds);
router.post('/ads/:id/event', ctrl.trackAdEvent);

// Authenticated user routes (accepts Firebase Auth ID token OR Delicious Sheri Customer JWT)
router.get('/profile', requireNovaUser, ctrl.getProfile);
router.get('/users/profile', requireNovaUser, ctrl.getProfile);
router.put('/users/profile/wallet', requireNovaUser, ctrl.attachExternalWallet);
router.put('/permissions', requireNovaUser, ctrl.updatePermissions);
router.get('/notifications', requireNovaUser, ctrl.getUserNotifications);
router.post('/notifications/read', requireNovaUser, ctrl.markNotificationsRead);

router.get('/mining/session', requireNovaUser, ctrl.getMiningSession);
router.post('/mining/start', requireNovaUser, ctrl.startMining);
router.post('/mining/sync', requireNovaUser, ctrl.syncMining);
router.post('/mining/heartbeat', requireNovaUser, ctrl.syncMining);
router.post('/mining/toggle-ads', requireNovaUser, ctrl.toggleAdMining);
router.post('/mining/stop', requireNovaUser, ctrl.stopMining);
router.post('/mining/boost', requireNovaUser, ctrl.buyBoost);

router.get('/wallet', requireNovaUser, ctrl.getWallet);
router.post('/wallet/transfer', requireNovaUser, ctrl.transferFunds);
router.post('/wallet/deposit', requireNovaUser, ctrl.depositFunds);
router.put('/wallet/attach', requireNovaUser, ctrl.attachExternalWallet);
router.post('/trade/quote', ctrl.quoteTrade);
router.post('/trade/execute', requireNovaUser, ctrl.executeTrade);

router.get('/users/shop/products', requireNovaUser, ctrl.getActiveProducts);
router.post('/users/shop/buy/:id', requireNovaUser, ctrl.buyProduct);
router.get('/users/shop/store-catalog', ctrl.getStoreCatalog);
router.get('/orders', requireNovaUser, ctrl.getMyStoreOrders);
router.post('/orders/buy', requireNovaUser, ctrl.createStoreOrderFromNova);

router.get('/surveys', requireNovaUser, ctrl.listSurveys);
router.post('/surveys/complete/:id', requireNovaUser, ctrl.completeSurvey);

module.exports = router;
