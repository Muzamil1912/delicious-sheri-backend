const router = require('express').Router();
const { hydrateFromMongo } = require('./config/store');
const { bindSocketIo } = require('./services/securityGuardian');
const authRoutes = require('./routes/auth.routes');
const rbacRoutes = require('./routes/rbac.routes');
const contractsRoutes = require('./routes/contracts.routes');
const auraRoutes = require('./routes/aura.routes');
const studioRoutes = require('./routes/studio.routes');

router.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'aura-studio-platform-live',
    version: '1.0.0',
    features: ['free_studio_3d', 'independent_aura_ai', 'multilingual_bridge', 'granular_rbac', 'contracts_billing'],
  });
});

router.use('/auth', authRoutes);
router.use('/rbac', rbacRoutes);
router.use('/contracts', contractsRoutes);
router.use('/aura', auraRoutes);
router.use('/studio', studioRoutes);

module.exports = {
  auraStudioRouter: router,
  hydrateAuraStudioStore: hydrateFromMongo,
  bindAuraStudioSocket: bindSocketIo,
};
