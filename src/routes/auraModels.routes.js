const router = require('express').Router();
const { requireAdmin } = require('../middleware/adminAuth.middleware');
const {
  getModelsAndPluginsState,
  selectActiveModel,
  addCustomModel,
  togglePlugin,
  addCustomPlugin,
} = require('../auraStudio/services/auraEngine');

router.use(requireAdmin);

// Returns all available AI models/versions, active model, and attachable plugins/toolsets
router.get('/', (req, res) => {
  return res.json({ ok: true, ...getModelsAndPluginsState() });
});

router.put('/select', (req, res) => {
  try {
    const { modelId } = req.body || {};
    if (!modelId) return res.status(400).json({ error: 'modelId is required.' });
    const state = selectActiveModel(String(modelId));
    return res.json({ ok: true, message: `Active AI model switched to ${state.activeModel.name}.`, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.post('/custom', (req, res) => {
  try {
    const state = addCustomModel(req.body || {});
    return res.status(201).json({ ok: true, message: `Attached & activated ${state.activeModel.name}.`, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.put('/plugins/:pluginId', (req, res) => {
  try {
    const state = togglePlugin(req.params.pluginId, req.body?.enabled);
    return res.json({ ok: true, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.post('/plugins/custom', (req, res) => {
  try {
    const state = addCustomPlugin(req.body || {});
    return res.status(201).json({ ok: true, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

module.exports = router;
