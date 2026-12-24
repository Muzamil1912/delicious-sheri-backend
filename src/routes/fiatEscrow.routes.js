const router = require('express').Router();
const ctrl = require('../controllers/fiatEscrow.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');
const { requireNovaUser } = require('../middleware/novaAuth.middleware');

// Public bank template search & active checkout bank methods
router.get('/templates', ctrl.listBankTemplates);
router.get('/banks', ctrl.listPublicBanks);

// Authenticated NexVora User Buy/Sell/Escrow endpoints
router.get('/orders/my', requireNovaUser, ctrl.listMyOrders);
router.post('/orders', requireNovaUser, ctrl.createOrder);
router.post('/orders/:id/submit-proof', requireNovaUser, ctrl.submitOrderProof);

// Admin Payment Management & Pending Approvals + Two-Stage Escrow Controls
router.get('/admin/banks', requireAdmin, ctrl.adminListBanks);
router.post('/admin/banks', requireAdmin, ctrl.adminCreateBank);
router.put('/admin/banks/:id', requireAdmin, ctrl.adminUpdateBank);
router.delete('/admin/banks/:id', requireAdmin, ctrl.adminDeleteBank);
router.put('/admin/escrow-settings', requireAdmin, ctrl.adminUpdateEscrowSettings);

router.get('/admin/orders', requireAdmin, ctrl.adminListOrders);
router.post('/admin/orders/:id/lock-escrow', requireAdmin, ctrl.adminLockEscrow);
router.post('/admin/orders/:id/release-phase1', requireAdmin, ctrl.adminReleasePhase1);
router.post('/admin/orders/:id/release-phase2', requireAdmin, ctrl.adminReleasePhase2);
router.post('/admin/orders/:id/approve', requireAdmin, ctrl.adminApproveOrder);
router.post('/admin/orders/:id/reject', requireAdmin, ctrl.adminRejectOrder);

module.exports = router;
