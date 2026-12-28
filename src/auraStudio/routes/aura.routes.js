const router = require('express').Router();
const { loadDb, saveDb, genId } = require('../config/store');
const { requireAuth, requireOwner, optionalAuth } = require('../middleware/auth.middleware');
const {
  checkOllamaStatus,
  chatWithAura,
  generateImageFromPrompt,
  generateVideoFromPrompt,
  generateVoiceConfig,
  addTrainingSample,
} = require('../services/auraEngine');
const { SUPPORTED_LANGUAGES, detectLanguage, translateText } = require('../services/translationService');
const { getIo } = require('../services/securityGuardian');

// Aura Status & Independent Model Health
router.get('/status', async (req, res) => {
  const db = loadDb();
  const ollama = await checkOllamaStatus();
  return res.json({
    ok: true,
    auraConfig: db.auraConfig,
    trainingSamplesCount: db.auraTrainingData.length,
    ollama,
    supportedLanguages: SUPPORTED_LANGUAGES,
  });
});

// Live Voice/Text/Vision Chat with Independent Aura AI
router.post('/chat', optionalAuth, async (req, res) => {
  try {
    const { prompt, language = 'en', visionContext = null, mood = 'helpful' } = req.body || {};
    if (!String(prompt || '').trim()) {
      return res.status(400).json({ error: 'Please provide a message or voice transcript for Aura.' });
    }
    const result = await chatWithAura({ prompt, language, visionContext, mood });
    return res.json({ ok: true, ...result });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Aura chat failed.' });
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
  const { prompt, durationSec = 15, style = 'cinematic', language = 'en' } = req.body || {};
  if (!String(prompt || '').trim()) return res.status(400).json({ error: 'Video prompt is required.' });
  const video = generateVideoFromPrompt({ prompt, durationSec, style, language });
  return res.json({ ok: true, video });
});

router.post('/generate/voice', optionalAuth, (req, res) => {
  const { text, language = 'en', rate = 1.0, pitch = 1.0 } = req.body || {};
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
    return res.status(400).json({ error: 'Both sample prompt and ideal Aura reply are required.' });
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

// Real-Time Global Multilingual Translation & Customer <-> Owner Urdu Bridge
router.post('/translate', async (req, res) => {
  const { text, sourceLang = 'auto', targetLang = 'ur' } = req.body || {};
  if (!String(text || '').trim()) return res.status(400).json({ error: 'Text to translate is required.' });
  const result = await translateText({ text, sourceLang, targetLang });
  return res.json({ ok: true, ...result });
});

router.get('/bridge/:sessionId', (req, res) => {
  const db = loadDb();
  const session = db.translationSessions[req.params.sessionId] || {
    sessionId: req.params.sessionId,
    customerLang: 'en',
    ownerLang: 'ur',
    messages: [],
  };
  return res.json({ ok: true, session });
});

router.post('/bridge/message', async (req, res) => {
  const {
    sessionId = 'live-storefront',
    senderRole = 'customer', // 'customer' | 'owner'
    text = '',
    ownerLang = 'ur',
    customerLangOverride = null,
  } = req.body || {};

  if (!String(text).trim()) {
    return res.status(400).json({ error: 'Message text is required.' });
  }

  const db = loadDb();
  if (!db.translationSessions[sessionId]) {
    db.translationSessions[sessionId] = {
      sessionId,
      customerLang: 'en',
      ownerLang: ownerLang || 'ur',
      messages: [],
    };
  }
  const session = db.translationSessions[sessionId];
  session.ownerLang = ownerLang || session.ownerLang || 'ur';

  let sourceLang;
  let targetLang;
  let foreignLanguagePrompt = null;

  if (senderRole === 'customer') {
    sourceLang = customerLangOverride || detectLanguage(text);
    session.customerLang = sourceLang;
    targetLang = session.ownerLang;
    if (sourceLang !== targetLang) {
      const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === sourceLang);
      foreignLanguagePrompt = `Aura detected a customer speaking ${langMeta?.name || sourceLang.toUpperCase()}. Auto-translating to ${
        session.ownerLang.toUpperCase()
      } for Owner.`;
    }
  } else {
    sourceLang = session.ownerLang;
    targetLang = session.customerLang || 'en';
  }

  const translated = await translateText({ text, sourceLang, targetLang });

  const msg = {
    id: genId('tmsg'),
    sessionId,
    senderRole,
    originalLang: translated.detectedLang,
    targetLang: translated.targetLang,
    originalText: translated.originalText,
    translatedText: translated.translatedText,
    engine: translated.engine,
    foreignLanguagePrompt,
    createdAt: new Date().toISOString(),
  };

  session.messages.push(msg);
  if (session.messages.length > 100) session.messages = session.messages.slice(-100);
  saveDb();

  const io = getIo();
  if (io) {
    io.to(`translate:${sessionId}`).emit('bridge:message', msg);
    if (foreignLanguagePrompt) {
      io.to('owner:guardian').emit('bridge:foreign-customer-prompt', {
        sessionId,
        prompt: foreignLanguagePrompt,
        message: msg,
      });
    }
  }

  return res.status(201).json({ ok: true, message: msg, session });
});

module.exports = router;
