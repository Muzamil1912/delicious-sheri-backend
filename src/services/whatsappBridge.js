const axios = require('axios');
const crypto = require('crypto');
const prisma = require('../utils/db');
const { emitToAdmin } = require('../realtime');

const DEFAULT_WHATSAPP_CONFIG = {
  enabled: true,
  provider: process.env.WHATSAPP_PROVIDER || 'wa_link', // meta | twilio | webhook | wa_link
  adminPhone: process.env.WHATSAPP_ADMIN_PHONE || '',
  webhookUrl: process.env.WHATSAPP_WEBHOOK_URL || '',
  webhookSecret: process.env.WHATSAPP_WEBHOOK_SECRET || '',
  metaPhoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
  metaAccessToken: process.env.WHATSAPP_ACCESS_TOKEN || '',
  verifyToken: process.env.WHATSAPP_VERIFY_TOKEN || 'delicious-sheri-aura-wa',
  autoNotifyOrders: true,
  autoNotifyProductStudio: true,
  autoNotifyQueueAlerts: true,
  followUpMinutes: 15,
  updatedAt: null,
};

function sanitizePhone(raw) {
  return String(raw || '').replace(/[^\d+]/g, '').trim();
}

function normalizeWaDigits(raw) {
  return String(raw || '').replace(/[^\d]/g, '');
}

async function loadWhatsAppState() {
  let cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } }).catch(() => null);
  if (!cfg) {
    cfg = await prisma.novaConfig.create({ data: { key: 'main' } }).catch(() => null);
  }
  const rpcCfg = cfg?.rpcNodeConfig && typeof cfg.rpcNodeConfig === 'object' ? cfg.rpcNodeConfig : {};
  const eco = rpcCfg.__auraEcosystem && typeof rpcCfg.__auraEcosystem === 'object' ? rpcCfg.__auraEcosystem : {};
  const wa = {
    ...DEFAULT_WHATSAPP_CONFIG,
    ...(eco.whatsapp || {}),
  };
  const logs = Array.isArray(eco.whatsappLogs) ? eco.whatsappLogs : [];
  return { cfg, rpcCfg, eco, wa, logs };
}

async function saveWhatsAppState(waPatch, newLogEntry = null) {
  const { cfg, rpcCfg, eco, wa, logs } = await loadWhatsAppState();
  const nextWa = {
    ...wa,
    ...(waPatch || {}),
    updatedAt: new Date().toISOString(),
  };
  const nextLogs = newLogEntry ? [newLogEntry, ...logs].slice(0, 80) : logs;
  const nextEco = {
    ...eco,
    whatsapp: nextWa,
    whatsappLogs: nextLogs,
  };
  if (cfg) {
    await prisma.novaConfig.update({
      where: { key: 'main' },
      data: {
        rpcNodeConfig: {
          ...rpcCfg,
          __auraEcosystem: nextEco,
        },
      },
    });
  }
  return { wa: nextWa, logs: nextLogs };
}

function maskConfigForClient(wa) {
  return {
    ...wa,
    hasMetaToken: Boolean(wa.metaAccessToken || process.env.WHATSAPP_ACCESS_TOKEN),
    metaAccessToken: wa.metaAccessToken ? '••••••••' : '',
    hasWebhookSecret: Boolean(wa.webhookSecret || process.env.WHATSAPP_WEBHOOK_SECRET),
    webhookSecret: wa.webhookSecret ? '••••••••' : '',
    hasTwilioCreds: Boolean(process.env.TWILIO_SID && process.env.TWILIO_AUTH_TOKEN),
  };
}

/**
 * Send a WhatsApp message to the Admin (or custom phone) through whichever provider is configured:
 * - Meta WhatsApp Cloud API (`meta`)
 * - Twilio WhatsApp (`twilio`)
 * - External Bridge / Webhook (`webhook`, e.g., Baileys / Evolution / n8n)
 * - Direct `wa.me` click-to-chat + live Admin log (`wa_link` fallback)
 */
async function sendWhatsAppMessage({ to, message, mediaUrl = '', category = 'aura_notification', meta = {} }) {
  const { wa } = await loadWhatsAppState();
  const targetPhone = sanitizePhone(to || wa.adminPhone || process.env.WHATSAPP_ADMIN_PHONE || '');
  const cleanMessage = String(message || '').trim();
  if (!cleanMessage) {
    throw new Error('WhatsApp message text cannot be empty.');
  }

  const digits = normalizeWaDigits(targetPhone);
  const waLink = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(cleanMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(cleanMessage)}`;

  const provider = wa.provider || 'wa_link';
  let deliveryStatus = 'queued_link';
  let providerResponse = null;
  let errorDetail = null;

  if (!wa.enabled) {
    deliveryStatus = 'paused';
  } else if (provider === 'meta') {
    const phoneNumberId = wa.metaPhoneNumberId || process.env.WHATSAPP_PHONE_NUMBER_ID;
    const token = wa.metaAccessToken || process.env.WHATSAPP_ACCESS_TOKEN;
    if (phoneNumberId && token && digits) {
      try {
        const payload = mediaUrl
          ? {
              messaging_product: 'whatsapp',
              to: digits,
              type: 'image',
              image: { link: mediaUrl, caption: cleanMessage.slice(0, 1000) },
            }
          : {
              messaging_product: 'whatsapp',
              to: digits,
              type: 'text',
              text: { body: cleanMessage.slice(0, 4000) },
            };
        const resp = await axios.post(
          `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`,
          payload,
          { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, timeout: 12000 }
        );
        deliveryStatus = 'sent_meta';
        providerResponse = resp.data?.messages?.[0]?.id || 'ok';
      } catch (err) {
        deliveryStatus = 'fallback_link';
        errorDetail = err.response?.data?.error?.message || err.message;
      }
    } else {
      deliveryStatus = 'fallback_link';
      errorDetail = 'Meta Phone Number ID, Access Token, or Admin Phone not configured yet — generated direct wa.me link instead.';
    }
  } else if (provider === 'twilio') {
    const sid = process.env.TWILIO_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886';
    if (sid && authToken && targetPhone) {
      try {
        const params = new URLSearchParams();
        params.set('From', from.startsWith('whatsapp:') ? from : `whatsapp:${from}`);
        params.set('To', targetPhone.startsWith('whatsapp:') ? targetPhone : `whatsapp:${targetPhone.startsWith('+') ? targetPhone : `+${digits}`}`);
        params.set('Body', cleanMessage);
        if (mediaUrl) params.set('MediaUrl', mediaUrl);
        const basic = Buffer.from(`${sid}:${authToken}`).toString('base64');
        const resp = await axios.post(
          `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
          params.toString(),
          { headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 12000 }
        );
        deliveryStatus = 'sent_twilio';
        providerResponse = resp.data?.sid || 'ok';
      } catch (err) {
        deliveryStatus = 'fallback_link';
        errorDetail = err.response?.data?.message || err.message;
      }
    } else {
      deliveryStatus = 'fallback_link';
      errorDetail = 'Twilio credentials or Admin Phone not configured yet — generated direct wa.me link instead.';
    }
  } else if (provider === 'webhook') {
    const url = wa.webhookUrl || process.env.WHATSAPP_WEBHOOK_URL;
    if (url) {
      try {
        const headers = { 'Content-Type': 'application/json' };
        const secret = wa.webhookSecret || process.env.WHATSAPP_WEBHOOK_SECRET;
        if (secret) headers['x-aura-whatsapp-secret'] = secret;
        const resp = await axios.post(
          url,
          { to: targetPhone, digits, message: cleanMessage, mediaUrl, category, meta, timestamp: new Date().toISOString() },
          { headers, timeout: 12000 }
        );
        deliveryStatus = 'sent_webhook';
        providerResponse = resp.status;
      } catch (err) {
        deliveryStatus = 'fallback_link';
        errorDetail = err.message;
      }
    } else {
      deliveryStatus = 'fallback_link';
      errorDetail = 'Custom WhatsApp bridge/webhook URL not set — generated direct wa.me link instead.';
    }
  } else {
    deliveryStatus = 'ready_wa_link';
  }

  const logEntry = {
    id: `wa-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
    direction: 'outbound',
    to: targetPhone || 'Admin WhatsApp',
    provider,
    category,
    message: cleanMessage,
    mediaUrl: mediaUrl || '',
    deliveryStatus,
    providerResponse,
    errorDetail,
    waLink,
    createdAt: new Date().toISOString(),
  };

  await saveWhatsAppState(null, logEntry).catch(() => {});
  emitToAdmin('aura:whatsapp-log', logEntry);

  return logEntry;
}

async function recordInboundWhatsAppMessage({ from = '', body = '', profileName = '', raw = null }) {
  const entry = {
    id: `wa-in-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
    direction: 'inbound',
    from: String(from || 'WhatsApp User'),
    profileName: String(profileName || ''),
    message: String(body || '').slice(0, 2000),
    deliveryStatus: 'received',
    rawSummary: raw ? JSON.stringify(raw).slice(0, 300) : '',
    createdAt: new Date().toISOString(),
  };
  await saveWhatsAppState(null, entry).catch(() => {});
  emitToAdmin('aura:whatsapp-log', entry);
  return entry;
}

module.exports = {
  DEFAULT_WHATSAPP_CONFIG,
  loadWhatsAppState,
  saveWhatsAppState,
  maskConfigForClient,
  sendWhatsAppMessage,
  recordInboundWhatsAppMessage,
};
