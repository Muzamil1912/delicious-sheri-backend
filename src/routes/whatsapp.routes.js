const router = require('express').Router();
const { requireAdmin } = require('../middleware/adminAuth.middleware');
const {
  loadWhatsAppState,
  saveWhatsAppState,
  maskConfigForClient,
  sendWhatsAppMessage,
  recordInboundWhatsAppMessage,
} = require('../services/whatsappBridge');
const { enqueueJob } = require('../services/auraJobQueue');

// Admin: Get WhatsApp bridge config & recent message logs
router.get('/admin/config', requireAdmin, async (req, res, next) => {
  try {
    const { wa, logs } = await loadWhatsAppState();
    res.json({ ok: true, config: maskConfigForClient(wa), logs });
  } catch (err) {
    next(err);
  }
});

// Admin: Update WhatsApp bridge config
router.put('/admin/config', requireAdmin, async (req, res, next) => {
  try {
    const b = req.body || {};
    const patch = {};
    if (b.enabled !== undefined) patch.enabled = Boolean(b.enabled);
    if (['meta', 'twilio', 'webhook', 'wa_link'].includes(b.provider)) patch.provider = b.provider;
    if (b.adminPhone !== undefined) patch.adminPhone = String(b.adminPhone).trim();
    if (b.webhookUrl !== undefined) patch.webhookUrl = String(b.webhookUrl).trim();
    if (b.webhookSecret !== undefined && b.webhookSecret !== '••••••••') patch.webhookSecret = String(b.webhookSecret).trim();
    if (b.metaPhoneNumberId !== undefined) patch.metaPhoneNumberId = String(b.metaPhoneNumberId).trim();
    if (b.metaAccessToken !== undefined && b.metaAccessToken !== '••••••••') patch.metaAccessToken = String(b.metaAccessToken).trim();
    if (b.verifyToken !== undefined) patch.verifyToken = String(b.verifyToken).trim();
    if (b.autoNotifyOrders !== undefined) patch.autoNotifyOrders = Boolean(b.autoNotifyOrders);
    if (b.autoNotifyProductStudio !== undefined) patch.autoNotifyProductStudio = Boolean(b.autoNotifyProductStudio);
    if (b.autoNotifyQueueAlerts !== undefined) patch.autoNotifyQueueAlerts = Boolean(b.autoNotifyQueueAlerts);
    if (b.followUpMinutes !== undefined) patch.followUpMinutes = Math.max(1, Number(b.followUpMinutes) || 15);

    const { wa, logs } = await saveWhatsAppState(patch);
    res.json({ ok: true, config: maskConfigForClient(wa), logs });
  } catch (err) {
    next(err);
  }
});

// Admin: Send direct WhatsApp message or notification immediately
router.post('/admin/send', requireAdmin, async (req, res, next) => {
  try {
    const { to = '', message = '', mediaUrl = '', category = 'admin_direct' } = req.body || {};
    const logEntry = await sendWhatsAppMessage({ to, message, mediaUrl, category });
    res.json({ ok: true, log: logEntry });
  } catch (err) {
    next(err);
  }
});

// Admin: Schedule a WhatsApp follow-up through the Continuous Online Queue
router.post('/admin/followup', requireAdmin, async (req, res, next) => {
  try {
    const { to = '', message = '', delayMinutes = 15, recurringMinutes = 0, title = '' } = req.body || {};
    if (!String(message || '').trim()) {
      return res.status(400).json({ error: 'Please enter the WhatsApp follow-up message.' });
    }
    const job = await enqueueJob({
      type: 'whatsapp_followup',
      title: title || `WhatsApp Follow-Up (${delayMinutes}m)`,
      payload: { to, message },
      createdBy: 'admin',
      runAfterSeconds: Math.max(0, Number(delayMinutes) || 0) * 60,
      recurringMinutes: Math.max(0, Number(recurringMinutes) || 0),
      notifyWhatsApp: false,
    });
    res.status(201).json({ ok: true, job });
  } catch (err) {
    next(err);
  }
});

// Meta / External WhatsApp Webhook Verification (GET)
router.get('/webhook', async (req, res) => {
  const { wa } = await loadWhatsAppState();
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token && token === (wa.verifyToken || process.env.WHATSAPP_VERIFY_TOKEN || 'delicious-sheri-aura-wa')) {
    return res.status(200).send(String(challenge || 'OK'));
  }
  return res.status(200).json({ ok: true, service: 'aura-whatsapp-webhook' });
});

// Inbound WhatsApp Webhook (supports Meta Cloud API, Twilio, and Custom Bridge JSON)
router.post('/webhook', async (req, res, next) => {
  try {
    const body = req.body || {};
    // Meta Cloud API shape
    const metaMsg = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    const metaContact = body?.entry?.[0]?.changes?.[0]?.value?.contacts?.[0];
    if (metaMsg) {
      const recorded = await recordInboundWhatsAppMessage({
        from: metaMsg.from,
        profileName: metaContact?.profile?.name || '',
        body: metaMsg.text?.body || metaMsg.caption || `[${metaMsg.type || 'media'}]`,
        raw: metaMsg,
      });
      return res.status(200).json({ ok: true, received: recorded.id });
    }
    // Twilio or Custom Bridge shape
    const from = body.From || body.from || body.sender || 'WhatsApp Bridge';
    const text = body.Body || body.body || body.message || body.text || '';
    const recorded = await recordInboundWhatsAppMessage({
      from,
      profileName: body.ProfileName || body.name || '',
      body: text || 'Inbound webhook ping received',
      raw: body,
    });
    res.status(200).json({ ok: true, received: recorded.id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
