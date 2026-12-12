const router = require('express').Router();
const ctrl = require('../controllers/platformOps.controller');
const { requireAdmin } = require('../middleware/adminAuth.middleware');

router.use(requireAdmin);

// Portable EVM RPC Node & Explorer Control
router.get('/rpc', ctrl.getRpcControl);
router.put('/rpc', ctrl.updateRpcControl);
router.post('/rpc/probe', ctrl.probeRpcEndpoint);

// Master Resource, Expiry, Limit & Billing Tracker
router.get('/resources', ctrl.listResources);
router.post('/resources', ctrl.createResource);
router.put('/resources/:id', ctrl.updateResource);
router.delete('/resources/:id', ctrl.deleteResource);

// Ongoing & Future Cross-Platform Tasks / Roadmap Backlog
router.get('/tasks', ctrl.listTasks);
router.post('/tasks', ctrl.createTask);
router.put('/tasks/:id', ctrl.updateTask);
router.delete('/tasks/:id', ctrl.deleteTask);

module.exports = router;
