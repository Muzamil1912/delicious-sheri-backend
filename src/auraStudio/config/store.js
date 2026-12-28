const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const prisma = require('../../utils/db');

const DATA_DIR = path.join(__dirname, '..', '..', '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'aura-studio-db.json');

/**
 * Master RBAC Asset & Micro-Feature Catalog.
 * Sub-Admins start with ZERO enabled pages and ZERO enabled micro-features.
 * Only the Master Owner can toggle individual pages or micro-features ON/OFF.
 */
const RBAC_ASSETS = [
  {
    id: 'studio',
    label: 'Aura AI Video, Photo & 3D Creator',
    routePath: '/creator',
    description: 'Free multi-track video, photo retouching, and Three.js 3D engine',
    microFeatures: [
      { key: 'timeline_edit', label: 'Multi-Track Video & Audio Timeline' },
      { key: 'photo_retouch', label: 'Photo Retouch & Background Removal' },
      { key: 'three_d_engine', label: '3D Modeling & WebGL Rendering' },
      { key: 'export_media', label: 'Export & Download Media' },
    ],
  },
  {
    id: 'products',
    label: 'Products & Pricing Manager',
    routePath: '/sub-admin/products',
    description: 'Manage store catalog, descriptions, media, and prices',
    microFeatures: [
      { key: 'view_products', label: 'View Product Catalog' },
      { key: 'create_product', label: 'Add New Products' },
      { key: 'edit_price', label: 'Modify Product Prices (Sensitive)' },
      { key: 'delete_product', label: 'Delete Products (Sensitive)' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders & Fulfillment Desk',
    routePath: '/sub-admin/orders',
    description: 'Process customer orders, tracking updates, and refunds',
    microFeatures: [
      { key: 'view_orders', label: 'View Incoming Orders' },
      { key: 'update_status', label: 'Update Order Status' },
      { key: 'refund_order', label: 'Issue Refunds (Sensitive)' },
      { key: 'export_orders', label: 'Export Order CSV' },
    ],
  },
  {
    id: 'aura_ai',
    label: 'Independent Aura AI & Translator',
    routePath: '/aura',
    description: 'Live voice/vision, prompt-to-media generation, and multilingual customer bridge',
    microFeatures: [
      { key: 'voice_vision', label: 'Live Voice & Camera Vision' },
      { key: 'prompt_media_gen', label: 'Prompt-to-Video / Image / Voice' },
      { key: 'live_translate', label: 'Real-Time Multilingual Translator' },
      { key: 'train_model', label: 'Edit Aura Training Dataset (Sensitive)' },
    ],
  },
  {
    id: 'analytics',
    label: 'Revenue & Insights Dashboard',
    routePath: '/sub-admin/analytics',
    description: 'View traffic, conversions, and platform financial summaries',
    microFeatures: [
      { key: 'view_overview', label: 'View Traffic Overview' },
      { key: 'view_financials', label: 'View Financial Revenue (Sensitive)' },
      { key: 'export_reports', label: 'Export Financial Reports (Sensitive)' },
    ],
  },
];

const DEFAULT_CONTRACT_TEXT = `DIGITAL SUB-ADMIN OPERATIONS, CONFIDENTIALITY & MONITORING AGREEMENT (v1.0)

1. Zero-Trust Permissions: Sub-Admin accounts start with an empty workspace. Access to any page or micro-feature is granted solely by the Master Owner and may be revoked or overridden instantly.
2. Confidentiality & Anti-Tamper Policy: Sub-Admins agree never to alter restricted pricing, export unauthorized customer records, or bypass disabled feature toggles. All unauthorized attempts automatically notify Aura Security Guardian.
3. Activity Monitoring & Consent: Sub-Admins consent to continuous route, click, edit, and parameter activity logging, as well as optional verification snapshots when policy-enabled by the Owner.
4. Free Trial & Subscription Billing: Every signed contract begins with an automatic 1-Month (30-Day) Free Trial. After the free trial expires, continued workspace access requires an active 1-Month, 2-Month, or 3-Month billing plan (fixed fee or agreed revenue-share percentage). Unpaid or expired plans suspend Sub-Admin feature access automatically.`;

function createDefaultDb() {
  const ownerEmail = String(process.env.OWNER_EMAIL || 'owner@aurastudio.app').toLowerCase().trim();
  const ownerPassword = String(
    process.env.OWNER_PASSWORD || process.env.SEED_ADMIN_PASSWORD || 'OwnerMaster@2026'
  );
  const ownerName = String(process.env.OWNER_NAME || 'Master Owner');
  const now = new Date().toISOString();

  return {
    users: [
      {
        id: 'usr_master_owner',
        fullName: ownerName,
        email: ownerEmail,
        passwordHash: bcrypt.hashSync(ownerPassword, 10),
        role: 'owner',
        preferredLang: 'ur',
        isSuspended: false,
        suspensionReason: '',
        lastActiveRoute: '/master-admin',
        lastSeenAt: now,
        createdAt: now,
      },
    ],
    // Map: { [userId]: { [assetId]: { pageEnabled: boolean, featureToggles: { [key]: boolean }, ownerOverrideLocked: boolean, updatedAt } } }
    permissions: {},
    activityLogs: [],
    securityAlerts: [],
    verificationSnapshots: [],
    contracts: {},
    subscriptions: {},
    auraTrainingData: [
      {
        id: 'trn_seed_1',
        topic: 'Platform Mission',
        promptText: 'What is Aura Studio Platform?',
        idealReply:
          'Aura Studio is a 100% free CapCut-style video, photo, and 3D creative studio powered by Aura — an independent self-trainable AI agent with live voice/vision and real-time multilingual translation.',
        language: 'en',
        tags: ['studio', 'aura', 'free'],
        createdAt: now,
      },
      {
        id: 'trn_seed_2',
        topic: 'Owner Support Policy',
        promptText: 'How does multilingual customer chat work?',
        idealReply:
          'When a foreign customer speaks or types in English, Chinese, or Arabic, Aura detects the language automatically, translates it into Urdu for the owner in real time, and translates the owner’s Urdu reply back to the customer’s language.',
        language: 'en',
        tags: ['translation', 'urdu', 'customer'],
        createdAt: now,
      },
    ],
    auraConfig: {
      ollamaBaseUrl: process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434',
      ollamaModel: process.env.OLLAMA_MODEL || 'llama3.1',
      modelVersion: 'Aura-Local-v1.0',
      lastTrainedAt: now,
      trainingRuns: 1,
    },
    studioProjects: [],
    translationSessions: {},
    demoProducts: [
      { id: 'prod_1', name: 'Aura Cinema LUT Pack (Free)', priceUsd: 0, stock: 999, category: 'Studio Assets' },
      { id: 'prod_2', name: 'Signature Artisan Gift Box', priceUsd: 24, stock: 45, category: 'Storefront' },
    ],
    demoOrders: [
      { id: 'ord_1001', customer: 'Liam Carter (UK)', totalUsd: 48, status: 'processing', createdAt: now },
      { id: 'ord_1002', customer: 'Wei Chen (CN)', totalUsd: 96, status: 'confirmed', createdAt: now },
    ],
  };
}

let dbCache = null;
let mongoSyncInFlight = false;
let mongoSyncQueued = false;

function syncOwnerEnvCredentials(db) {
  const ownerEmail = String(process.env.OWNER_EMAIL || 'owner@aurastudio.app').toLowerCase().trim();
  const ownerPassword = String(
    process.env.OWNER_PASSWORD || process.env.SEED_ADMIN_PASSWORD || 'OwnerMaster@2026'
  );
  const owner = db.users?.find((u) => u.role === 'owner');
  if (owner) {
    owner.email = ownerEmail;
    if (!bcrypt.compareSync(ownerPassword, owner.passwordHash)) {
      owner.passwordHash = bcrypt.hashSync(ownerPassword, 10);
    }
  }
}

async function persistToMongo() {
  if (!dbCache) return;
  if (mongoSyncInFlight) {
    mongoSyncQueued = true;
    return;
  }
  mongoSyncInFlight = true;
  try {
    let cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
    if (!cfg) cfg = await prisma.novaConfig.create({ data: { key: 'main' } });
    const rpcCfg = cfg.rpcNodeConfig && typeof cfg.rpcNodeConfig === 'object' ? cfg.rpcNodeConfig : {};
    await prisma.novaConfig.update({
      where: { key: 'main' },
      data: {
        rpcNodeConfig: {
          ...rpcCfg,
          __auraStudioPlatform: dbCache,
        },
      },
    });
  } catch (err) {
    console.warn('[AuraStudio] Mongo persistence warning (local cache still active):', err.message);
  } finally {
    mongoSyncInFlight = false;
    if (mongoSyncQueued) {
      mongoSyncQueued = false;
      void persistToMongo();
    }
  }
}

async function hydrateFromMongo() {
  try {
    const cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
    const stored = cfg?.rpcNodeConfig?.__auraStudioPlatform;
    if (stored && typeof stored === 'object' && Array.isArray(stored.users)) {
      dbCache = stored;
      syncOwnerEnvCredentials(dbCache);
      console.log(`[AuraStudio] Hydrated ${dbCache.users.length} users from MongoDB.`);
      return dbCache;
    }
  } catch (err) {
    console.warn('[AuraStudio] Mongo hydration fallback to local store:', err.message);
  }
  loadDb();
  void persistToMongo();
  return dbCache;
}

function loadDb() {
  if (dbCache) return dbCache;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DB_FILE)) {
    try {
      dbCache = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      syncOwnerEnvCredentials(dbCache);
      return dbCache;
    } catch {
      // Corrupt file fallback
    }
  }
  dbCache = createDefaultDb();
  saveDb();
  return dbCache;
}

function saveDb() {
  if (!dbCache) return;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), 'utf8');
  } catch {
    // Ephemeral container filesystem safe fallback
  }
  void persistToMongo();
}

function genId(prefix) {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

function getUserPermissionsMap(userId) {
  const db = loadDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return {};

  // Master Owner ALWAYS has full unrestricted access + override to every page & micro-feature
  if (user.role === 'owner') {
    const full = {};
    for (const asset of RBAC_ASSETS) {
      const toggles = {};
      for (const f of asset.microFeatures) toggles[f.key] = true;
      full[asset.id] = {
        pageEnabled: true,
        featureToggles: toggles,
        ownerOverrideLocked: false,
      };
    }
    return full;
  }

  // Sub-Admin starts completely empty by default
  const stored = db.permissions[userId] || {};
  const result = {};
  for (const asset of RBAC_ASSETS) {
    const entry = stored[asset.id] || {};
    const toggles = {};
    for (const f of asset.microFeatures) {
      toggles[f.key] = Boolean(entry.featureToggles?.[f.key]);
    }
    result[asset.id] = {
      pageEnabled: Boolean(entry.pageEnabled),
      featureToggles: toggles,
      ownerOverrideLocked: Boolean(entry.ownerOverrideLocked),
      updatedAt: entry.updatedAt || null,
    };
  }
  return result;
}

/**
 * Evaluates a Sub-Admin's Digital Contract, 1-Month Free Trial, and 1/2/3-Month Billing Plan.
 * Automatically suspends access if trial or billing period is expired and unpaid.
 */
function evaluateContractAndBillingStatus(userId) {
  const db = loadDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user || user.role !== 'sub_admin') {
    return { allowed: true, reason: 'non_sub_admin', contract: null, subscription: null };
  }

  const contract = db.contracts[userId] || null;
  const sub = db.subscriptions[userId] || null;

  if (!contract || contract.status === 'pending_signature' || !contract.signedAt) {
    return {
      allowed: false,
      code: 'CONTRACT_UNSIGNED',
      reason: 'You must read and digitally sign the Sub-Admin Agreement before accessing assigned features.',
      contract,
      subscription: sub,
      daysRemaining: 0,
    };
  }

  if (contract.status === 'terminated') {
    return {
      allowed: false,
      code: 'CONTRACT_TERMINATED',
      reason: 'Your Sub-Admin contract has been terminated by the Master Owner.',
      contract,
      subscription: sub,
      daysRemaining: 0,
    };
  }

  const nowMs = Date.now();
  const trialEndMs = contract.trialEndsAt ? new Date(contract.trialEndsAt).getTime() : 0;
  const periodEndMs = sub?.currentPeriodEnd ? new Date(sub.currentPeriodEnd).getTime() : 0;

  // Still inside automatic 1-Month (30-Day) Free Trial
  if (trialEndMs > nowMs && (!sub || sub.paymentStatus === 'trial')) {
    const daysLeft = Math.max(0, Math.ceil((trialEndMs - nowMs) / (24 * 60 * 60 * 1000)));
    return {
      allowed: true,
      code: 'TRIAL_ACTIVE',
      reason: `1-Month Free Trial active (${daysLeft} days remaining).`,
      contract,
      subscription: sub,
      daysRemaining: daysLeft,
    };
  }

  // Active paid 1-Month / 2-Month / 3-Month billing cycle
  if (sub && sub.paymentStatus === 'paid' && periodEndMs > nowMs) {
    const daysLeft = Math.max(0, Math.ceil((periodEndMs - nowMs) / (24 * 60 * 60 * 1000)));
    return {
      allowed: true,
      code: 'SUBSCRIPTION_ACTIVE',
      reason: `${sub.planCycleMonths}-Month Subscription active (${daysLeft} days remaining).`,
      contract,
      subscription: sub,
      daysRemaining: daysLeft,
    };
  }

  // Trial or Billing Period Expired -> Auto-Suspend Sub-Admin Access!
  if (sub?.autoSuspendOnExpiry !== false) {
    let dirty = false;
    if (contract.status !== 'overdue_suspended') {
      contract.status = 'overdue_suspended';
      dirty = true;
    }
    if (sub && sub.paymentStatus !== 'overdue') {
      sub.paymentStatus = 'overdue';
      dirty = true;
    }
    if (!user.isSuspended) {
      user.isSuspended = true;
      user.suspensionReason = 'Free trial / subscription billing cycle expired. Renew plan with Master Owner to restore access.';
      dirty = true;
    }
    if (dirty) saveDb();
  }

  return {
    allowed: false,
    code: 'SUBSCRIPTION_OVERDUE',
    reason: 'Your 1-Month Free Trial or Subscription cycle has expired. Access is automatically suspended until payment is confirmed.',
    contract,
    subscription: sub,
    daysRemaining: 0,
  };
}

module.exports = {
  RBAC_ASSETS,
  DEFAULT_CONTRACT_TEXT,
  hydrateFromMongo,
  loadDb,
  saveDb,
  genId,
  sanitizeUser,
  getUserPermissionsMap,
  evaluateContractAndBillingStatus,
};
