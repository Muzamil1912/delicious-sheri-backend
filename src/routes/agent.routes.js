const router = require('express').Router();
const ctrl = require('../controllers/agent.controller');

router.get('/state', ctrl.getState);
router.post('/chat', ctrl.chat);

module.exports = router;
