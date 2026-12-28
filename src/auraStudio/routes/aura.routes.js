const router = require('express').Router();
const { loadDb, saveDb } = require('../config/store');
const { requireAuth, requireOwner, optionalAuth } = require('../middleware/auth.middleware');
const {
  getModelsAndPluginsState,
  selectActiveModel,
  addCustomModel,
  togglePlugin,
  addCustomPlugin,
  checkOllamaStatus,
  chatWithAura,
  generateImageFromPrompt,
  generateVideoFromPrompt,
  generateVoiceConfig,
  addTrainingSample,
} = require('../services/auraEngine');
const { SUPPORTED_LANGUAGES, translateText } = require('../services/translationService');

// Aura Status, Active Model, Plugins & Independent Engine Health
router.get('/status', async (req, res) => {
  const db = loadDb();
  const ollama = await checkOllamaStatus();
  const modelState = getModelsAndPluginsState();
  return res.json({
    ok: true,
    auraConfig: db.auraConfig,
    ...modelState,
    trainingSamplesCount: db.auraTrainingData.length,
    ollama,
    supportedLanguages: SUPPORTED_LANGUAGES,
  });
});

// Admin Panel Model/Version Selector & Plugins Endpoints
router.get('/models', (req, res) => {
  return res.json({ ok: true, ...getModelsAndPluginsState() });
});

router.put('/models/select', requireAuth, requireOwner, (req, res) => {
  try {
    const { modelId } = req.body || {};
    if (!modelId) return res.status(400).json({ error: 'modelId is required.' });
    const state = selectActiveModel(String(modelId));
    return res.json({ ok: true, message: `Switched active AI model to ${state.activeModel.name}.`, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.post('/models/custom', requireAuth, requireOwner, (req, res) => {
  try {
    const state = addCustomModel(req.body || {});
    return res.status(201).json({ ok: true, message: `Added & activated custom model ${state.activeModel.name}.`, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.put('/plugins/:pluginId', requireAuth, requireOwner, (req, res) => {
  try {
    const state = togglePlugin(req.params.pluginId, req.body?.enabled);
    return res.json({ ok: true, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

router.post('/plugins/custom', requireAuth, requireOwner, (req, res) => {
  try {
    const state = addCustomPlugin(req.body || {});
    return res.status(201).json({ ok: true, ...state });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Live Continuous Voice/Text/Vision/Autonomous Video Execution Chat
router.post('/chat', optionalAuth, async (req, res) => {
  try {
    const { prompt, language = 'auto', visionContext = null, uploadedMedia = [], mood = 'helpful' } = req.body || {};
    if (!String(prompt || '').trim()) {
      return res.status(400).json({ error: 'Please provide a message or voice transcript for Aura AI.' });
    }
    const result = await chatWithAura({ prompt, language, visionContext, uploadedMedia, mood });
    return res.json({ ok: true, ...result });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Aura AI request failed.' });
  }
});

// 100% Free Prompt-to-Image, Prompt-to-Video, Prompt-to-Voice Generation
router.post('/generate/image', optionalAuth, (req, res) => {
  const { prompt, style = 'cinematic' } = req.body || {};
  if (!String(prompt || '').trim()) return res.status(400).json({ error: 'Image prompt is required.' });
  const asset = generateImageFromPrompt({ prompt, style });
  return res.json({ ok: true, asset });
});

router.post('/generate/video', optionalAuth, (req, res) => {
  const { prompt, durationSec = 16, style = '3d-render', language = 'auto', uploadedMedia = [] } = req.body || {};
  if (!String(prompt || '').trim()) return res.status(400).json({ error: 'Video prompt is required.' });
  const video = generateVideoFromPrompt({ prompt, durationSec, style, language, uploadedMedia });
  return res.json({ ok: true, video });
});

router.post('/generate/voice', optionalAuth, (req, res) => {
  const { text, language = 'auto', rate = 1.0, pitch = 1.0 } = req.body || {};
  if (!String(text || '').trim()) return res.status(400).json({ error: 'Voice text is required.' });
  const voice = generateVoiceConfig({ text, language, rate, pitch });
  return res.json({ ok: true, voice });
});

// Independent Owner Self-Training Dataset & Local Ollama Configuration
router.get('/training', requireAuth, (req, res) => {
  const db = loadDb();
  return res.json({
    ok: true,
    auraConfig: db.auraConfig,
    samples: db.auraTrainingData,
  });
});

router.post('/training', requireAuth, requireOwner, (req, res) => {
  const { topic, promptText, idealReply, language = 'en', tags = [] } = req.body || {};
  if (!String(promptText || '').trim() || !String(idealReply || '').trim()) {
    return res.status(400).json({ error: 'Both sample prompt and ideal Aura AI reply are required.' });
  }
  const result = addTrainingSample({
    ownerId: req.user.id,
    topic,
    promptText,
    idealReply,
    language,
    tags,
  });
  return res.status(201).json({ ok: true, ...result });
});

router.delete('/training/:id', requireAuth, requireOwner, (req, res) => {
  const db = loadDb();
  db.auraTrainingData = db.auraTrainingData.filter((s) => s.id !== req.params.id);
  saveDb();
  return res.json({ ok: true });
});

router.put('/config', requireAuth, requireOwner, (req, res) => {
  const { ollamaBaseUrl, ollamaModel } = req.body || {};
  const db = loadDb();
  if (ollamaBaseUrl) db.auraConfig.ollamaBaseUrl = String(ollamaBaseUrl).trim();
  if (ollamaModel) db.auraConfig.ollamaModel = String(ollamaModel).trim();
  saveDb();
  return res.json({ ok: true, auraConfig: db.auraConfig });
});

// Internal multilingual translation helper (used transparently by Aura AI voice/chat)
router.post('/translate', async (req, res) => {
  const { text, sourceLang = 'auto', targetLang = 'ur' } = req.body || {};
  if (!String(text || '').trim()) return res.status(400).json({ error: 'Text to translate is required.' });
  const result = await translateText({ text, sourceLang, targetLang });
  return res.json({ ok: true, ...result });
});

module.exports = router;
