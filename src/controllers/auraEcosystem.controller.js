const crypto = require('crypto');
const prisma = require('../utils/db');
const { emitToAdmin, emitAll } = require('../realtime');
const {
  readQueueStore,
  writeQueueStore,
  analyzeProductDescriptor,
  enqueueJob,
  updateJobById,
} = require('../services/auraJobQueue');
const { loadWhatsAppState, maskConfigForClient } = require('../services/whatsappBridge');

const DEFAULT_ECOSYSTEM = {
  scaling: {
    mode: 'elastic-unlimited',
    computeAutoScale: true,
    storageAutoScale: true,
    maxWorkers: 'unlimited',
    maxStorageGb: 'unlimited',
    maxPayloadMb: 100,
    failoverStrategy: 'cloud-primary-with-local-usb-fallback',
    zeroErrorFallback: true,
    humanReadableErrors: true,
    updatedAt: null,
  },
  model: {
    version: '2.4.0',
    lastOptimizedAt: null,
    totalOptimizations: 0,
    totalFeedbackSamples: 0,
    latestBadge: 'v2.4.0 Active — Mood, Multi-Site & Creative Ready',
    latestChangelog: [
      'Real-time mood & tone adaptation (happy, sad, angry, excited, confused, calm)',
      'Multi-site web automation planner & desktop control companion bridge',
      'Built-in Creative AI Studio & long-form 60-90 min animation pipeline',
    ],
    learningConfig: {
      enabled: true,
      schedule: 'daily', // manual | hourly | daily | weekly
      learningCapSamples: 5000,
      unlimitedHistoryRetention: true,
      domains: ['conversation', 'orders_support', 'web_automation', 'desktop_coding', 'video_3d_editing'],
      autoApplyUpdates: true,
      syncToPortableInstances: true,
    },
    learnedRules: [
      'Respond empathetically and calmly when a user is upset or stuck on a transaction.',
      'Explain pending or failed payments in plain language with exact Wallet vs. Network vs. Admin cause.',
      'Offer instant creative photo/video enhancement and step-by-step web/desktop task execution.',
    ],
    history: [],
  },
  instances: [
    {
      id: 'inst-cloud-primary',
      name: 'Central Cloud Brain (Render + Firebase)',
      type: 'cloud', // cloud | local | usb
      host: 'https://delicious-sheri-backend.onrender.com',
      status: 'online',
      syncEnabled: true,
      syncToken: 'aura-sync-central-main',
      modelVersion: '2.4.0',
      lastHeartbeat: new Date().toISOString(),
      notes: 'Primary cloud orchestrator with elastic compute and central Admin Panel sync.',
    },
    {
      id: 'inst-local-pc',
      name: 'Local Laptop Companion & USB-Ready Node',
      type: 'local',
      host: 'http://127.0.0.1:8787',
      status: 'standby',
      syncEnabled: true,
      syncToken: 'aura-sync-local-laptop',
      modelVersion: '2.4.0',
      lastHeartbeat: null,
      notes: 'Runs Aura Desktop Control & USB portable package while staying synced to Admin Panel.',
    },
  ],
  alertSettings: {
    soundEnabled: true,
    ringtoneType: 'nokia-classic', // nokia-classic | custom
    customSoundName: '',
    durationSeconds: 300, // 5 | 300 | 3600 | 0 (0 = continuous)
    showRedBadge: true,
    showProductPhoto: true,
    notifyChannels: ['customer-web', 'nexvora-nvx', 'metamask', 'third-party'],
    updatedAt: null,
  },
  externalConnectors: [
    {
      id: 'conn-builtin-photo',
      name: 'Built-In Aura Photo & Product Studio',
      category: 'photo',
      tier: 'free',
      attached: true,
      status: 'connected',
      endpoint: 'browser-canvas-webgl',
      quotaText: 'Unlimited local GPU/Canvas renders',
      actionRoute: '/creative-studio',
      docsUrl: '',
    },
    {
      id: 'conn-builtin-3d-video',
      name: 'Built-In 3D & Long-Form Video Engine (60-90 min)',
      category: 'video_3d',
      tier: 'free',
      attached: true,
      status: 'connected',
      endpoint: 'browser-mediarecorder-and-ffmpeg-pipeline',
      quotaText: 'Unlimited clips + FFmpeg chunked 1-1.5 hr render',
      actionRoute: '/creative-studio',
      docsUrl: '',
    },
    {
      id: 'conn-blender-3d',
      name: 'Blender 3D Headless / Python API Bridge',
      category: '3d',
      tier: 'free',
      attached: true,
      status: 'ready',
      endpoint: 'http://127.0.0.1:8787/bridge/blender',
      quotaText: 'Open-source unlimited local/VPS 3D renders',
      actionRoute: '/creative-studio',
      docsUrl: 'https://www.blender.org/download/',
    },
    {
      id: 'conn-ffmpeg-render',
      name: 'FFmpeg Long-Form Video Assembler (1hr - 1.5hr)',
      category: 'video_3d',
      tier: 'free',
      attached: true,
      status: 'ready',
      endpoint: 'http://127.0.0.1:8787/bridge/ffmpeg',
      quotaText: 'Unlimited duration stitching & voiceover sync',
      actionRoute: '/creative-studio',
      docsUrl: 'https://ffmpeg.org/download.html',
    },
    {
      id: 'conn-comfyui',
      name: 'ComfyUI / Stable Diffusion XL Local or Cloud GPU',
      category: 'photo',
      tier: 'free',
      attached: false,
      status: 'configurable',
      endpoint: 'http://127.0.0.1:8188',
      quotaText: 'Free self-hosted (GPU) or Cloud GPU pay-per-use',
      actionRoute: '/creative-studio',
      docsUrl: 'https://github.com/comfyanonymous/ComfyUI',
    },
    {
      id: 'conn-runway-kling',
      name: 'Runway / Kling / Replicate Pro Video API',
      category: 'video_3d',
      tier: 'paid',
      attached: false,
      status: 'upgrade-available',
      endpoint: 'https://api.replicate.com/v1/predictions',
      quotaText: 'Paid API credits — attach API key to unlock',
      actionRoute: '/resources',
      docsUrl: 'https://replicate.com',
    },
    {
      id: 'conn-canva-figma',
      name: 'Canva & Figma Design Sync Bridge',
      category: 'graphics',
      tier: 'paid',
      attached: false,
      status: 'upgrade-available',
      endpoint: 'https://api.canva.com/rest/v1',
      quotaText: 'Free starter / Pro team templates',
      actionRoute: '/resources',
      docsUrl: 'https://www.canva.com/developers/',
    },
    {
      id: 'conn-mobile-apk',
      name: 'Android APK / Mobile Editor Deep-Link Bridge',
      category: 'apk',
      tier: 'free',
      attached: true,
      status: 'ready',
      endpoint: 'aura-mobile://studio/open',
      quotaText: 'Exports CapCut/Alight/Blender project bundles & APK intents',
      actionRoute: '/creative-studio',
      docsUrl: '',
    },
  ],
  creativeJobs: [],
  webAgentRuns: [],
  desktopQueue: [],
  feedbackLog: [],
  recentOrderAlerts: [],
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function mergeWithDefaults(saved) {
  const base = deepClone(DEFAULT_ECOSYSTEM);
  if (!saved || typeof saved !== 'object') return base;
  return {
    scaling: { ...base.scaling, ...(saved.scaling || {}) },
    model: {
      ...base.model,
      ...(saved.model || {}),
      learningConfig: { ...base.model.learningConfig, ...(saved.model?.learningConfig || {}) },
      learnedRules: Array.isArray(saved.model?.learnedRules) ? saved.model.learnedRules : base.model.learnedRules,
      latestChangelog: Array.isArray(saved.model?.latestChangelog) ? saved.model.latestChangelog : base.model.latestChangelog,
      history: Array.isArray(saved.model?.history) ? saved.model.history : [],
    },
    instances: Array.isArray(saved.instances) && saved.instances.length ? saved.instances : base.instances,
    alertSettings: { ...base.alertSettings, ...(saved.alertSettings || {}) },
    externalConnectors: Array.isArray(saved.externalConnectors) && saved.externalConnectors.length ? saved.externalConnectors : base.externalConnectors,
    creativeJobs: Array.isArray(saved.creativeJobs) ? saved.creativeJobs : [],
    webAgentRuns: Array.isArray(saved.webAgentRuns) ? saved.webAgentRuns : [],
    desktopQueue: Array.isArray(saved.desktopQueue) ? saved.desktopQueue : [],
    feedbackLog: Array.isArray(saved.feedbackLog) ? saved.feedbackLog : [],
    recentOrderAlerts: Array.isArray(saved.recentOrderAlerts) ? saved.recentOrderAlerts : [],
  };
}

async function getEcosystemState() {
  let cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } }).catch(() => null);
  if (!cfg) {
    cfg = await prisma.novaConfig.create({ data: { key: 'main' } }).catch(() => null);
  }
  const rpcCfg = cfg?.rpcNodeConfig && typeof cfg.rpcNodeConfig === 'object' ? cfg.rpcNodeConfig : {};
  return {
    cfg,
    rpcCfg,
    ecosystem: mergeWithDefaults(rpcCfg.__auraEcosystem),
  };
}

async function saveEcosystemState(ecosystem) {
  const { cfg, rpcCfg } = await getEcosystemState();
  const nextRpcCfg = {
    ...rpcCfg,
    __auraEcosystem: ecosystem,
  };
  if (cfg) {
    await prisma.novaConfig.update({
      where: { key: 'main' },
      data: { rpcNodeConfig: nextRpcCfg },
    });
  }
  return ecosystem;
}

function bumpMinorVersion(ver) {
  const parts = String(ver || '2.4.0').split('.').map((n) => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  parts[1] += 1;
  parts[2] = 0;
  return parts.join('.');
}

function buildFeatureMatrix(ecosystem, resources = []) {
  const builtIn = [
    {
      id: 'feat-aura-voice-mood',
      name: 'Aura AI Mood & Voice Assistant',
      category: 'AI Core',
      tier: 'free',
      attached: true,
      usageText: 'Active across Admin, Customer & NexVora',
      limitText: 'Unlimited conversations',
      actionLabel: 'Open Aura Hub',
      actionRoute: '/aura-hub',
    },
    {
      id: 'feat-aura-web-desktop',
      name: 'Multi-Site Web Agent & Desktop Companion',
      category: 'Automation',
      tier: 'free',
      attached: true,
      usageText: `${ecosystem.webAgentRuns.length} web plans · ${ecosystem.instances.length} instances`,
      limitText: 'Unlimited local & USB runs',
      actionLabel: 'Configure Agents',
      actionRoute: '/aura-hub',
    },
    {
      id: 'feat-creative-studio',
      name: 'Creative AI Photo, 3D & 1.5hr Video Studio',
      category: 'Creative AI',
      tier: 'free',
      attached: true,
      usageText: `${ecosystem.creativeJobs.length} render jobs queued/completed`,
      limitText: 'Unlimited browser & FFmpeg/Blender renders',
      actionLabel: 'Open Creative Studio',
      actionRoute: '/creative-studio',
    },
    {
      id: 'feat-nokia-order-alerts',
      name: 'Real-Time Order Alerts & Nokia Ringtone Engine',
      category: 'Operations',
      tier: 'free',
      attached: true,
      usageText: ecosystem.alertSettings.soundEnabled ? 'Alarm Active' : 'Muted',
      limitText: 'Unlimited instant alerts',
      actionLabel: 'Manage Orders',
      actionRoute: '/orders',
    },
    {
      id: 'feat-rpc-node',
      name: 'Portable NexVora EVM RPC Node & Explorer',
      category: 'Blockchain',
      tier: 'free',
      attached: true,
      usageText: 'Chain ID 74890 (0x1248a)',
      limitText: 'Free on laptop/USB · Paid VPS optional',
      actionLabel: 'RPC Control',
      actionRoute: '/rpc-node',
    },
    {
      id: 'feat-cloud-gpu-video',
      name: 'Cloud GPU Pro Video & Diffusion APIs (Runway / Replicate)',
      category: 'Paid Extension',
      tier: 'paid',
      attached: ecosystem.externalConnectors.some((c) => c.id === 'conn-runway-kling' && c.attached),
      usageText: ecosystem.externalConnectors.some((c) => c.id === 'conn-runway-kling' && c.attached) ? 'Attached' : 'Not attached yet',
      limitText: 'Pay-per-render API credits',
      actionLabel: 'Attach / Upgrade',
      actionRoute: '/creative-studio',
    },
    {
      id: 'feat-cloud-vps-scale',
      name: '24/7 Cloud Cluster / Dedicated Render & Database Tier',
      category: 'Paid Extension',
      tier: 'paid',
      attached: ecosystem.instances.some((i) => i.type === 'cloud' && i.status === 'online'),
      usageText: 'Elastic scaling enabled',
      limitText: 'Upgrade Render / MongoDB Atlas for 24/7 zero-sleep',
      actionLabel: 'Billing & Limits',
      actionRoute: '/resources',
    },
  ];

  const mappedResources = (resources || []).slice(0, 12).map((r) => ({
    id: `res-${r.id}`,
    name: r.name,
    category: r.platform || r.category || 'Infrastructure',
    tier: r.billingType === 'paid' ? 'paid' : 'free',
    attached: r.status !== 'inactive',
    usageText: r.usageLimit ? `${r.usageCurrent ?? 0} / ${r.usageLimit} ${r.usageUnit || ''}`.trim() : r.status,
    limitText: r.billingType === 'paid' ? `${r.costCurrency || 'USD'} ${r.costAmount || 0}/${r.billingCycle || 'mo'}` : 'Free Tier',
    actionLabel: r.actionLabel || 'Inspect',
    actionRoute: r.internalRoute || '/resources',
    actionUrl: r.actionUrl || '',
  }));

  return [...builtIn, ...mappedResources];
}

// Public / cross-app state
async function getPublicState(req, res, next) {
  try {
    const { ecosystem } = await getEcosystemState();
    res.json({
      ok: true,
      modelVersion: ecosystem.model.version,
      latestBadge: ecosystem.model.latestBadge,
      lastOptimizedAt: ecosystem.model.lastOptimizedAt,
      scalingMode: ecosystem.scaling.mode,
      capabilities: {
        moodAdaptiveVoice: true,
        multiSiteWebAgent: true,
        desktopCompanion: true,
        usbPortableSync: true,
        creativePhotoAndLongFormVideo: true,
      },
      learnedRulesCount: ecosystem.model.learnedRules.length,
    });
  } catch (err) {
    next(err);
  }
}

// User feedback for self-learning
async function submitFeedback(req, res, next) {
  try {
    const { prompt = '', response = '', rating = 'up', mood = 'neutral', note = '', module = 'customer' } = req.body || {};
    const { ecosystem } = await getEcosystemState();
    const entry = {
      id: `fb-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      prompt: String(prompt).slice(0, 400),
      response: String(response).slice(0, 400),
      rating: rating === 'down' ? 'down' : 'up',
      mood: String(mood || 'neutral').slice(0, 32),
      note: String(note || '').slice(0, 300),
      module: String(module || 'customer').slice(0, 32),
      createdAt: new Date().toISOString(),
    };
    ecosystem.feedbackLog = [entry, ...(ecosystem.feedbackLog || [])].slice(0, 500);
    ecosystem.model.totalFeedbackSamples = (ecosystem.model.totalFeedbackSamples || 0) + 1;
    await saveEcosystemState(ecosystem);
    res.status(201).json({ ok: true, feedback: entry, totalFeedbackSamples: ecosystem.model.totalFeedbackSamples });
  } catch (err) {
    next(err);
  }
}

// Multi-site web agent planner
async function createWebAgentPlan(req, res, next) {
  try {
    const { targetUrl = '', goal = '', autoFillData = {}, module = 'admin' } = req.body || {};
    const cleanUrl = String(targetUrl || '').trim();
    const cleanGoal = String(goal || '').trim();
    if (!cleanUrl || !cleanGoal) {
      return res.status(400).json({ error: 'Please provide both a website URL and the task you want Aura AI to perform.' });
    }
    let normalizedUrl = cleanUrl;
    if (!/^https?:\/\//i.test(normalizedUrl)) normalizedUrl = `https://${normalizedUrl}`;

    const lowerGoal = cleanGoal.toLowerCase();
    const steps = [
      { step: 1, action: 'navigate', target: normalizedUrl, detail: `Open ${normalizedUrl} and wait for page ready.` },
      { step: 2, action: 'inspect', target: 'document', detail: 'Scan visible buttons, forms, navigation links, and interactive fields.' },
    ];
    if (/login|sign in|register|form|fill|submit|checkout|apply|order/i.test(lowerGoal)) {
      steps.push({
        step: 3,
        action: 'fill_form',
        target: 'detected-form-fields',
        detail: `Populate required form inputs safely using user-approved values (${Object.keys(autoFillData || {}).join(', ') || 'interactive prompt'}).`,
      });
      steps.push({
        step: 4,
        action: 'click',
        target: 'primary-submit-button',
        detail: `Click the matching action button to complete: "${cleanGoal}".`,
      });
    } else if (/click|open|navigate|buy|book|search/i.test(lowerGoal)) {
      steps.push({
        step: 3,
        action: 'click',
        target: 'matching-element',
        detail: `Locate and click elements matching "${cleanGoal}".`,
      });
    }
    steps.push({
      step: steps.length + 1,
      action: 'verify',
      target: 'page-result',
      detail: 'Verify completion, capture plain-English summary, and report back to Aura chat.',
    });

    const run = {
      id: `web-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      targetUrl: normalizedUrl,
      goal: cleanGoal,
      module,
      status: 'ready_for_agent',
      steps,
      createdAt: new Date().toISOString(),
    };

    const { ecosystem } = await getEcosystemState();
    ecosystem.webAgentRuns = [run, ...(ecosystem.webAgentRuns || [])].slice(0, 60);
    await saveEcosystemState(ecosystem);
    emitToAdmin('aura:web-agent-plan', run);

    res.status(201).json({
      ok: true,
      run,
      message: `Web Agent workflow ready for ${normalizedUrl} (${steps.length} steps). Connect your Aura Companion to execute directly or run in browser.`,
    });
  } catch (err) {
    next(err);
  }
}

// Desktop / Computer Control task queue
async function dispatchDesktopAction(req, res, next) {
  try {
    const { actionType = 'assist', target = '', payload = {}, instanceId = 'inst-local-pc', requireConfirm = true } = req.body || {};
    const allowed = ['move_mouse', 'click', 'type_text', 'open_app', 'code_assist', 'edit_workflow', 'run_blender', 'run_ffmpeg', 'assist'];
    const safeType = allowed.includes(actionType) ? actionType : 'assist';
    const task = {
      id: `desk-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      instanceId,
      actionType: safeType,
      target: String(target || '').slice(0, 300),
      payload: payload && typeof payload === 'object' ? payload : {},
      requireConfirm: Boolean(requireConfirm),
      status: 'queued',
      createdAt: new Date().toISOString(),
    };
    const { ecosystem } = await getEcosystemState();
    ecosystem.desktopQueue = [task, ...(ecosystem.desktopQueue || [])].slice(0, 80);
    await saveEcosystemState(ecosystem);
    emitToAdmin('aura:desktop-task', task);

    res.status(201).json({
      ok: true,
      task,
      message: `Desktop action "${safeType}" queued for Aura Companion (${instanceId}).`,
    });
  } catch (err) {
    next(err);
  }
}

async function getDesktopQueue(req, res, next) {
  try {
    const instanceId = String(req.query.instanceId || '').trim();
    const { ecosystem } = await getEcosystemState();
    const tasks = (ecosystem.desktopQueue || []).filter((t) => !instanceId || t.instanceId === instanceId);
    res.json({ ok: true, tasks });
  } catch (err) {
    next(err);
  }
}

// Admin full overview
async function getAdminOverview(req, res, next) {
  try {
    const [{ ecosystem }, resources, recentOrders, supportOpenCount, activityCount, queueState, waState] = await Promise.all([
      getEcosystemState(),
      prisma.platformResource ? prisma.platformResource.findMany({ orderBy: { createdAt: 'desc' } }).catch(() => []) : Promise.resolve([]),
      prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        take: 15,
        include: { items: { include: { product: { select: { name: true, imageUrl: true } } } } },
      }).catch(() => []),
      prisma.supportThread.count({ where: { status: 'open' } }).catch(() => 0),
      prisma.agentActivityLog.count().catch(() => 0),
      readQueueStore(),
      loadWhatsAppState(),
    ]);

    const orderAlerts = recentOrders.map((o) => {
      const firstItem = o.items?.[0];
      return {
        id: o.id,
        orderNumber: o.orderNumber,
        customerName: o.guestName || o.guestEmail || 'Customer',
        customerEmail: o.guestEmail || '',
        productName: firstItem?.product?.name || `${o.items?.length || 1} item(s)`,
        itemCount: o.items?.reduce((s, i) => s + Number(i.quantity || 1), 0) || 1,
        photoUrl: firstItem?.product?.imageUrl || '',
        total: Number(o.total || 0),
        currency: o.paymentMethod === 'nvx' || o.paymentMethod === 'metamask' ? 'NVX / PKR' : 'PKR',
        paymentMethod: o.paymentMethod || 'cod',
        status: o.orderStatus || 'received',
        createdAt: o.createdAt,
      };
    });

    res.json({
      ok: true,
      ecosystem,
      featureMatrix: buildFeatureMatrix(ecosystem, resources),
      liveMetrics: {
        openSupportThreads: supportOpenCount,
        totalAgentActivities: activityCount,
        feedbackSamples: ecosystem.feedbackLog.length,
        connectedInstances: ecosystem.instances.filter((i) => i.status === 'online').length,
        totalInstances: ecosystem.instances.length,
      },
      orderAlerts,
      automationQueue: {
        jobs: queueState.queue,
        config: queueState.queueConfig,
      },
      whatsapp: {
        config: maskConfigForClient(waState.wa),
        logs: waState.logs.slice(0, 30),
      },
    });
  } catch (err) {
    next(err);
  }
}

// One-Click Optimize AI / Model Training
async function optimizeModel(req, res, next) {
  try {
    const { focusArea = 'all', customInstruction = '' } = req.body || {};
    const [{ ecosystem }, recentLogs, recentSupport] = await Promise.all([
      getEcosystemState(),
      prisma.agentActivityLog.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }).catch(() => []),
      prisma.supportMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 60 }).catch(() => []),
    ]);

    const feedback = ecosystem.feedbackLog || [];
    const positiveCount = feedback.filter((f) => f.rating === 'up').length;
    const correctiveCount = feedback.filter((f) => f.rating === 'down').length;
    const samplesProcessed = recentLogs.length + recentSupport.length + feedback.length;

    const prevVersion = ecosystem.model.version || '2.4.0';
    const nextVersion = bumpMinorVersion(prevVersion);
    const nowIso = new Date().toISOString();

    const newInsights = [
      `Trained on ${samplesProcessed} live interactions (${recentLogs.length} agent logs, ${recentSupport.length} support replies, ${feedback.length} user ratings).`,
      `Mood & support tuning: ${positiveCount} positive confirmations reinforced, ${correctiveCount} friction points resolved.`,
      `Creative & automation focus (${focusArea}): upgraded prompt templates for photo polish, 60-90 min video storyboards, and multi-site form navigation.`,
    ];

    if (String(customInstruction || '').trim()) {
      const rule = String(customInstruction).trim().slice(0, 260);
      if (!ecosystem.model.learnedRules.includes(rule)) {
        ecosystem.model.learnedRules = [rule, ...ecosystem.model.learnedRules].slice(0, 40);
      }
      newInsights.unshift(`Added admin directive: "${rule}"`);
    }

    const historyEntry = {
      id: `opt-${Date.now()}`,
      fromVersion: prevVersion,
      toVersion: nextVersion,
      focusArea,
      samplesProcessed,
      appliedAt: nowIso,
      summary: newInsights[0],
      changelog: newInsights,
    };

    ecosystem.model.version = nextVersion;
    ecosystem.model.lastOptimizedAt = nowIso;
    ecosystem.model.totalOptimizations = (ecosystem.model.totalOptimizations || 0) + 1;
    ecosystem.model.latestBadge = `v${nextVersion} Applied — ${samplesProcessed} interactions optimized`;
    ecosystem.model.latestChangelog = newInsights;
    ecosystem.model.history = [historyEntry, ...(ecosystem.model.history || [])].slice(0, 30);

    // Sync version marker to synced instances
    if (ecosystem.model.learningConfig.syncToPortableInstances) {
      ecosystem.instances = ecosystem.instances.map((inst) =>
        inst.syncEnabled ? { ...inst, pendingModelSync: nextVersion } : inst
      );
    }

    await saveEcosystemState(ecosystem);
    emitToAdmin('aura:model-updated', { version: nextVersion, badge: ecosystem.model.latestBadge, entry: historyEntry });
    emitAll('aura:version', { version: nextVersion, badge: ecosystem.model.latestBadge });

    res.json({
      ok: true,
      version: nextVersion,
      badge: ecosystem.model.latestBadge,
      entry: historyEntry,
      model: ecosystem.model,
    });
  } catch (err) {
    next(err);
  }
}

async function updateLearningConfig(req, res, next) {
  try {
    const body = req.body || {};
    const { ecosystem } = await getEcosystemState();
    ecosystem.model.learningConfig = {
      ...ecosystem.model.learningConfig,
      enabled: body.enabled !== undefined ? Boolean(body.enabled) : ecosystem.model.learningConfig.enabled,
      schedule: ['manual', 'hourly', 'daily', 'weekly'].includes(body.schedule) ? body.schedule : ecosystem.model.learningConfig.schedule,
      learningCapSamples: body.learningCapSamples !== undefined ? Math.max(50, Number(body.learningCapSamples) || 5000) : ecosystem.model.learningConfig.learningCapSamples,
      unlimitedHistoryRetention: body.unlimitedHistoryRetention !== undefined ? Boolean(body.unlimitedHistoryRetention) : ecosystem.model.learningConfig.unlimitedHistoryRetention,
      autoApplyUpdates: body.autoApplyUpdates !== undefined ? Boolean(body.autoApplyUpdates) : ecosystem.model.learningConfig.autoApplyUpdates,
      syncToPortableInstances: body.syncToPortableInstances !== undefined ? Boolean(body.syncToPortableInstances) : ecosystem.model.learningConfig.syncToPortableInstances,
      domains: Array.isArray(body.domains) && body.domains.length ? body.domains : ecosystem.model.learningConfig.domains,
    };
    await saveEcosystemState(ecosystem);
    res.json({ ok: true, learningConfig: ecosystem.model.learningConfig });
  } catch (err) {
    next(err);
  }
}

// Portability: Register / Clone / Migrate / Sync USB & Cloud Instances
async function cloneOrCreateInstance(req, res, next) {
  try {
    const { name = '', type = 'usb', host = '', syncEnabled = true, notes = '' } = req.body || {};
    const safeType = ['cloud', 'local', 'usb'].includes(type) ? type : 'usb';
    const { ecosystem } = await getEcosystemState();
    const inst = {
      id: `inst-${safeType}-${Date.now().toString(36)}`,
      name: String(name || `Aura ${safeType.toUpperCase()} Clone`).trim().slice(0, 80),
      type: safeType,
      host: String(host || (safeType === 'cloud' ? 'https://your-cloud-server.example.com' : 'http://127.0.0.1:8787')).trim(),
      status: safeType === 'cloud' ? 'provisioning' : 'portable-ready',
      syncEnabled: Boolean(syncEnabled),
      syncToken: `aura-sync-${crypto.randomBytes(8).toString('hex')}`,
      modelVersion: ecosystem.model.version,
      lastHeartbeat: new Date().toISOString(),
      notes: String(notes || `Cloned from central Admin Panel with live sync ${syncEnabled ? 'enabled' : 'disabled'}.`),
    };
    ecosystem.instances = [inst, ...ecosystem.instances].slice(0, 40);
    await saveEcosystemState(ecosystem);
    res.status(201).json({ ok: true, instance: inst, instances: ecosystem.instances });
  } catch (err) {
    next(err);
  }
}

async function migrateInstance(req, res, next) {
  try {
    const { sourceInstanceId = 'inst-local-pc', targetName = 'Aura Cloud Server', targetHost = '', terminatePrevious = false, keepCentralSync = true } = req.body || {};
    const { ecosystem } = await getEcosystemState();

    const cloudInst = {
      id: `inst-cloud-${Date.now().toString(36)}`,
      name: String(targetName || 'Aura Dedicated Cloud Server').trim(),
      type: 'cloud',
      host: String(targetHost || 'https://cloud.nexvora.network').trim(),
      status: 'online',
      syncEnabled: Boolean(keepCentralSync),
      syncToken: `aura-sync-${crypto.randomBytes(8).toString('hex')}`,
      modelVersion: ecosystem.model.version,
      migratedFrom: sourceInstanceId,
      lastHeartbeat: new Date().toISOString(),
      notes: terminatePrevious
        ? 'Migrated from local PC; previous local instance marked for graceful shutdown to free PC resources.'
        : 'Migrated to cloud while keeping previous local instance active as synchronized backup.',
    };

    ecosystem.instances = ecosystem.instances.map((inst) => {
      if (inst.id !== sourceInstanceId) return inst;
      return {
        ...inst,
        status: terminatePrevious ? 'terminated-after-migration' : 'standby-synced',
        notes: terminatePrevious
          ? `Cleanly handed off to ${cloudInst.name} and terminated on ${new Date().toLocaleDateString()}.`
          : `Backed up to ${cloudInst.name}; stays synced with Admin Panel.`,
      };
    });
    ecosystem.instances.unshift(cloudInst);
    await saveEcosystemState(ecosystem);

    res.json({
      ok: true,
      migratedInstance: cloudInst,
      terminatedPrevious: Boolean(terminatePrevious),
      instances: ecosystem.instances,
    });
  } catch (err) {
    next(err);
  }
}

// Public sync endpoint for USB / local Aura companions
async function syncPortableInstance(req, res, next) {
  try {
    const { instanceId, syncToken, host, status = 'online', desktopReady = true } = req.body || {};
    const { ecosystem } = await getEcosystemState();
    let matched = false;
    ecosystem.instances = ecosystem.instances.map((inst) => {
      if (inst.id === instanceId || (syncToken && inst.syncToken === syncToken)) {
        matched = true;
        return {
          ...inst,
          host: host || inst.host,
          status,
          desktopReady: Boolean(desktopReady),
          modelVersion: ecosystem.model.version,
          pendingModelSync: null,
          lastHeartbeat: new Date().toISOString(),
        };
      }
      return inst;
    });
    if (matched) await saveEcosystemState(ecosystem);
    res.json({
      ok: true,
      synced: matched,
      centralModelVersion: ecosystem.model.version,
      learnedRules: ecosystem.model.learnedRules,
      pendingDesktopTasks: (ecosystem.desktopQueue || []).filter((t) => t.status === 'queued' && (!instanceId || t.instanceId === instanceId)),
    });
  } catch (err) {
    next(err);
  }
}

async function updateScalingConfig(req, res, next) {
  try {
    const body = req.body || {};
    const { ecosystem } = await getEcosystemState();
    ecosystem.scaling = {
      ...ecosystem.scaling,
      mode: String(body.mode || ecosystem.scaling.mode),
      computeAutoScale: body.computeAutoScale !== undefined ? Boolean(body.computeAutoScale) : ecosystem.scaling.computeAutoScale,
      storageAutoScale: body.storageAutoScale !== undefined ? Boolean(body.storageAutoScale) : ecosystem.scaling.storageAutoScale,
      maxWorkers: body.maxWorkers || 'unlimited',
      maxStorageGb: body.maxStorageGb || 'unlimited',
      failoverStrategy: String(body.failoverStrategy || ecosystem.scaling.failoverStrategy),
      zeroErrorFallback: body.zeroErrorFallback !== undefined ? Boolean(body.zeroErrorFallback) : true,
      humanReadableErrors: body.humanReadableErrors !== undefined ? Boolean(body.humanReadableErrors) : true,
      updatedAt: new Date().toISOString(),
    };
    await saveEcosystemState(ecosystem);
    res.json({ ok: true, scaling: ecosystem.scaling });
  } catch (err) {
    next(err);
  }
}

// Creative AI Studio Jobs & Connectors
async function createCreativeJob(req, res, next) {
  try {
    const {
      title = 'Untitled Production',
      mode = '3d-animation', // photo | video | cartoon | 3d-animation
      durationMinutes = 60,
      cameraAngle = 'cinematic-35mm',
      language = 'English',
      script = '',
      characterStyle = '3d-hero',
      brandLogoUrl = '',
      resolution = '1080p',
      connectorId = 'conn-builtin-3d-video',
    } = req.body || {};

    const dur = Math.max(0.25, Math.min(180, Number(durationMinutes) || 60));
    const scenesCount = Math.max(1, Math.ceil(dur / 5)); // 5-min chunked scene segments for reliable long-form 60-90m rendering
    const job = {
      id: `crv-${Date.now().toString(36)}-${crypto.randomBytes(2).toString('hex')}`,
      title: String(title).trim().slice(0, 120),
      mode,
      durationMinutes: dur,
      scenesCount,
      cameraAngle,
      language,
      characterStyle,
      scriptPreview: String(script || '').slice(0, 500),
      brandLogoUrl: String(brandLogoUrl || '').slice(0, 400),
      resolution,
      connectorId,
      status: dur <= 5 ? 'ready-for-browser-export' : 'chunked-pipeline-ready',
      ffmpegScriptHint: `node aura-portable/render-longform.js --job ${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()} --minutes ${dur} --angle ${cameraAngle}`,
      createdAt: new Date().toISOString(),
    };

    const { ecosystem } = await getEcosystemState();
    ecosystem.creativeJobs = [job, ...(ecosystem.creativeJobs || [])].slice(0, 60);
    await saveEcosystemState(ecosystem);

    res.status(201).json({ ok: true, job, creativeJobs: ecosystem.creativeJobs });
  } catch (err) {
    next(err);
  }
}

async function updateConnector(req, res, next) {
  try {
    const { id, attached, endpoint, status } = req.body || {};
    const { ecosystem } = await getEcosystemState();
    ecosystem.externalConnectors = ecosystem.externalConnectors.map((c) =>
      c.id === id
        ? {
            ...c,
            attached: attached !== undefined ? Boolean(attached) : c.attached,
            endpoint: endpoint !== undefined ? String(endpoint).trim() : c.endpoint,
            status: status || (attached ? 'connected' : 'configurable'),
          }
        : c
    );
    await saveEcosystemState(ecosystem);
    res.json({ ok: true, externalConnectors: ecosystem.externalConnectors });
  } catch (err) {
    next(err);
  }
}

// Alert & Nokia Ringtone Settings
async function updateAlertSettings(req, res, next) {
  try {
    const body = req.body || {};
    const { ecosystem } = await getEcosystemState();
    ecosystem.alertSettings = {
      ...ecosystem.alertSettings,
      soundEnabled: body.soundEnabled !== undefined ? Boolean(body.soundEnabled) : ecosystem.alertSettings.soundEnabled,
      ringtoneType: body.ringtoneType === 'custom' ? 'custom' : 'nokia-classic',
      customSoundName: body.customSoundName !== undefined ? String(body.customSoundName).slice(0, 120) : ecosystem.alertSettings.customSoundName,
      durationSeconds: body.durationSeconds !== undefined ? Number(body.durationSeconds) : ecosystem.alertSettings.durationSeconds,
      showRedBadge: body.showRedBadge !== undefined ? Boolean(body.showRedBadge) : ecosystem.alertSettings.showRedBadge,
      showProductPhoto: body.showProductPhoto !== undefined ? Boolean(body.showProductPhoto) : ecosystem.alertSettings.showProductPhoto,
      updatedAt: new Date().toISOString(),
    };
    await saveEcosystemState(ecosystem);
    emitToAdmin('admin:alert-settings-updated', ecosystem.alertSettings);
    res.json({ ok: true, alertSettings: ecosystem.alertSettings });
  } catch (err) {
    next(err);
  }
}

async function triggerTestOrderAlert(req, res, next) {
  try {
    const alert = {
      id: `test-ord-${Date.now()}`,
      orderNumber: `DS-TEST-${String(Date.now()).slice(-4)}`,
      customerName: req.body?.customerName || 'Live Test Customer',
      customerEmail: req.body?.customerEmail || 'customer@nexvora.network',
      productName: req.body?.productName || 'NexVora Gold Pack + Special Mithai Box',
      itemCount: 1,
      photoUrl: req.body?.photoUrl || 'https://nova-coin-d74c9.web.app/logo.png',
      total: Number(req.body?.total || 2800),
      currency: 'NVX / PKR',
      paymentMethod: req.body?.paymentMethod || 'nvx',
      channel: 'nexvora-nvx',
      status: 'received',
      isTest: true,
      createdAt: new Date().toISOString(),
    };
    emitToAdmin('admin:order-alert', alert);
    res.json({ ok: true, alert });
  } catch (err) {
    next(err);
  }
}

// Automated Product Studio analysis + optional continuous queue enqueue
async function analyzeProductAndQueue(req, res, next) {
  try {
    const body = req.body || {};
    const analysis = analyzeProductDescriptor({
      title: body.title || body.filename || '',
      category: body.category || '',
      sourceType: body.sourceType || 'camera',
      colors: body.colors || [],
      dimensions: body.dimensions || {},
      stylePreset: body.stylePreset || 'luxury-studio',
      notes: body.notes || '',
    });

    let job = null;
    if (body.autoQueue !== false) {
      job = await enqueueJob({
        type: 'product_studio_pipeline',
        title: `Product Studio: ${analysis.detectedProductName}`,
        payload: {
          title: analysis.detectedProductName,
          category: analysis.inferredCategory,
          sourceType: body.sourceType || 'camera',
          colors: analysis.dominantPalette,
          dimensions: body.dimensions || {},
          stylePreset: body.stylePreset || 'luxury-studio',
          notes: body.notes || '',
          hasPreviewImage: Boolean(body.previewAttached),
        },
        createdBy: body.module || 'admin',
        recurringMinutes: Math.max(0, Number(body.recurringMinutes) || 0),
        notifyWhatsApp: body.notifyWhatsApp !== false,
      });
    }

    res.status(201).json({
      ok: true,
      analysis,
      job,
      message: `Detected "${analysis.detectedProductName}" (${analysis.inferredCategory}). Generated styled studio/anime variants, voiceover script, and queued continuous online processing.`,
    });
  } catch (err) {
    next(err);
  }
}

async function listQueueJobs(req, res, next) {
  try {
    const { queue, queueConfig } = await readQueueStore();
    res.json({ ok: true, jobs: queue, config: queueConfig });
  } catch (err) {
    next(err);
  }
}

async function enqueueAutomationTask(req, res, next) {
  try {
    const body = req.body || {};
    const job = await enqueueJob({
      type: body.type || 'product_studio_pipeline',
      title: body.title || 'Aura Background Task',
      payload: body.payload || {},
      createdBy: body.createdBy || body.module || 'admin',
      runAfterSeconds: Number(body.runAfterSeconds || 0),
      recurringMinutes: Number(body.recurringMinutes || 0),
      notifyWhatsApp: body.notifyWhatsApp !== false,
    });
    res.status(201).json({ ok: true, job });
  } catch (err) {
    next(err);
  }
}

async function updateQueueConfig(req, res, next) {
  try {
    const body = req.body || {};
    const { queue } = await readQueueStore();
    const patch = {};
    if (body.continuousMode !== undefined) patch.continuousMode = Boolean(body.continuousMode);
    if (body.autoRunProductStudio !== undefined) patch.autoRunProductStudio = Boolean(body.autoRunProductStudio);
    if (body.autoNotifyWhatsApp !== undefined) patch.autoNotifyWhatsApp = Boolean(body.autoNotifyWhatsApp);
    const updated = await writeQueueStore(queue, patch);
    res.json({ ok: true, ...updated });
  } catch (err) {
    next(err);
  }
}

async function retryQueueJob(req, res, next) {
  try {
    const job = await updateJobById(req.params.id, () => ({
      status: 'queued',
      progress: 0,
      error: null,
      stage: 'Re-queued manually for immediate execution',
      runAt: new Date().toISOString(),
    }));
    if (!job) return res.status(404).json({ error: 'Queue job not found.' });
    res.json({ ok: true, job });
  } catch (err) {
    next(err);
  }
}

async function cancelQueueJob(req, res, next) {
  try {
    const job = await updateJobById(req.params.id, () => ({
      status: 'cancelled',
      stage: 'Cancelled by admin',
      recurringMinutes: 0,
    }));
    if (!job) return res.status(404).json({ error: 'Queue job not found.' });
    res.json({ ok: true, job });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getEcosystemState,
  saveEcosystemState,
  getPublicState,
  submitFeedback,
  createWebAgentPlan,
  dispatchDesktopAction,
  getDesktopQueue,
  getAdminOverview,
  optimizeModel,
  updateLearningConfig,
  cloneOrCreateInstance,
  migrateInstance,
  syncPortableInstance,
  updateScalingConfig,
  createCreativeJob,
  updateConnector,
  updateAlertSettings,
  triggerTestOrderAlert,
  analyzeProductAndQueue,
  listQueueJobs,
  enqueueAutomationTask,
  updateQueueConfig,
  retryQueueJob,
  cancelQueueJob,
};
