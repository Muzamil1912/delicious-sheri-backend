const axios = require('axios');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { NEXVORA_NETWORK_DEFAULTS, buildCoinMetadataPayload } = require('../config/novaCoinDefaults');

const DAY_MS = 24 * 60 * 60 * 1000;

function defaultRpcNodeConfig(novaConfig) {
  const saved = novaConfig?.rpcNodeConfig && typeof novaConfig.rpcNodeConfig === 'object' ? novaConfig.rpcNodeConfig : {};
  return {
    accessMode: saved.accessMode === 'public' ? 'public' : 'private',
    hostingMode: saved.hostingMode === 'vps' ? 'vps' : 'laptop',
    engineMode: saved.engineMode === 'proxy' ? 'proxy' : 'embedded',
    localRpcUrl: saved.localRpcUrl || 'http://127.0.0.1:8545',
    localExplorerUrl: saved.localExplorerUrl || 'http://127.0.0.1:8546',
    publicRpcUrl: saved.publicRpcUrl || novaConfig?.rpcUrl || NEXVORA_NETWORK_DEFAULTS.mainnet.rpcUrl,
    publicExplorerUrl: saved.publicExplorerUrl || novaConfig?.explorerUrl || NEXVORA_NETWORK_DEFAULTS.mainnet.explorerUrl,
    upstreamRpcUrl: saved.upstreamRpcUrl || '',
    maxRamMb: Number(saved.maxRamMb) || 512,
    maxCpuPercent: Number(saved.maxCpuPercent) || 75,
    rateLimitPerMin: Number(saved.rateLimitPerMin) || 300,
    autoStartEnabled: saved.autoStartEnabled !== false,
    notes: saved.notes || 'Runs locally on laptop with auto-start & BelowNormal priority; portable via USB or Docker to 24/7 VPS.',
    updatedAt: saved.updatedAt || null,
  };
}

async function getOrCreateMainNovaConfig() {
  let cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
  if (!cfg) {
    cfg = await prisma.novaConfig.create({ data: { key: 'main' } });
  }
  return cfg;
}

function daysFromNow(days) {
  return new Date(Date.now() + days * DAY_MS);
}

function daysAgo(days) {
  return new Date(Date.now() - days * DAY_MS);
}

function buildStarterResources() {
  return [
    {
      name: 'NexVora Web App Hosting (nova-coin-d74c9)',
      platform: 'NexVora',
      category: 'hosting',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(45),
      expiresAt: null,
      renewalDate: daysFromNow(18),
      usageCurrent: 1.8,
      usageLimit: 10,
      usageUnit: 'GB/mo transfer',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Open NexVora Live',
      actionUrl: 'https://nova-coin-d74c9.web.app',
      internalRoute: '/nova-hub',
      owner: 'muzamilkhan1521@gmail.com',
      notes: 'Firebase Spark Free tier (10 GB/mo bandwidth, 10 GB storage). Upgrade to Blaze if traffic spikes.',
    },
    {
      name: 'NexVora EVM RPC Node & Explorer',
      platform: 'NexVora',
      category: 'rpc_node',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(1),
      expiresAt: null,
      renewalDate: null,
      usageCurrent: 120,
      usageLimit: 512,
      usageUnit: 'MB RAM cap',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Manage RPC Node',
      actionUrl: 'http://127.0.0.1:8546',
      internalRoute: '/rpc-node',
      owner: 'Laptop / Portable USB',
      notes: 'Laptop-first portable RPC (Chain ID 74890 / 0x1248a). Public availability depends on laptop staying online until migrated to a 24/7 VPS.',
    },
    {
      name: 'nexvora.network Custom Domain & DNS',
      platform: 'NexVora',
      category: 'domain',
      billingType: 'paid',
      costAmount: 14,
      costCurrency: 'USD',
      billingCycle: 'yearly',
      startedAt: daysAgo(10),
      expiresAt: daysFromNow(355),
      renewalDate: daysFromNow(355),
      usageCurrent: 2,
      usageLimit: 10,
      usageUnit: 'DNS records',
      status: 'active',
      health: 'unknown',
      actionLabel: 'Configure RPC & DNS',
      actionUrl: 'https://dash.cloudflare.com',
      internalRoute: '/nova-coin',
      owner: 'Ops Admin',
      notes: 'Used for rpc.nexvora.network and explorer.nexvora.network via Cloudflare Tunnel or VPS reverse proxy.',
    },
    {
      name: 'Delicious Sheri Admin Panel Hosting',
      platform: 'Admin Panel',
      category: 'hosting',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(60),
      expiresAt: null,
      renewalDate: daysFromNow(18),
      usageCurrent: 0.6,
      usageLimit: 10,
      usageUnit: 'GB/mo transfer',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Open Nova Coin Config',
      actionUrl: 'https://delicious-sheri-admin.web.app',
      internalRoute: '/nova-coin',
      owner: 'osarmkhanosarm@gmail.com',
      notes: 'Firebase Hosting target delicious-sheri-admin (Odin Control Alpha).',
    },
    {
      name: 'Customer Web Storefront Hosting',
      platform: 'Customer Web',
      category: 'hosting',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(60),
      expiresAt: null,
      renewalDate: daysFromNow(18),
      usageCurrent: 3.1,
      usageLimit: 10,
      usageUnit: 'GB/mo transfer',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Manage Products',
      actionUrl: 'https://delicious-sheri.web.app',
      internalRoute: '/products',
      owner: 'osarmkhanosarm@gmail.com',
      notes: 'Firebase Hosting target delicious-sheri (public customer storefront).',
    },
    {
      name: 'Rider Portal Hosting & GPS Dispatch',
      platform: 'Rider Portal',
      category: 'hosting',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(50),
      expiresAt: null,
      renewalDate: daysFromNow(18),
      usageCurrent: 0.5,
      usageLimit: 10,
      usageUnit: 'GB/mo transfer',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Manage Riders',
      actionUrl: 'https://delicious-sheri-riders.web.app',
      internalRoute: '/riders',
      owner: 'osarmkhanosarm@gmail.com',
      notes: 'Firebase Hosting target delicious-sheri-riders with live Socket.IO GPS streaming.',
    },
    {
      name: 'Shared Backend API (Render Free Web Service)',
      platform: 'Backend / Infra',
      category: 'hosting',
      billingType: 'freemium',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(60),
      expiresAt: null,
      renewalDate: daysFromNow(19),
      usageCurrent: 610,
      usageLimit: 750,
      usageUnit: 'hrs/mo free compute',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Open Render Dashboard',
      actionUrl: 'https://dashboard.render.com',
      internalRoute: '/dashboard',
      owner: 'Backend Ops',
      notes: 'Render Free tier sleeps after 15m idle and caps at 750 free instance hours/month. Upgrade to Starter ($7/mo) for 24/7 zero cold-start.',
    },
    {
      name: 'MongoDB Atlas Cluster (M0 Free Tier)',
      platform: 'Backend / Infra',
      category: 'database',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'monthly',
      startedAt: daysAgo(60),
      expiresAt: null,
      renewalDate: null,
      usageCurrent: 185,
      usageLimit: 512,
      usageUnit: 'MB storage',
      status: 'active',
      health: 'healthy',
      actionLabel: 'Open Atlas Console',
      actionUrl: 'https://cloud.mongodb.com',
      internalRoute: '/transactions',
      owner: 'Backend Ops',
      notes: 'Shared MongoDB Atlas M0 free tier (512 MB storage limit, 500 max connections). Watch storage as transaction ledger grows.',
    },
    {
      name: 'SMS / Rider OTP Provider (Twilio / Simulator)',
      platform: 'Rider Portal',
      category: 'api_quota',
      billingType: 'trial',
      costAmount: 0,
      costCurrency: 'USD',
      billingCycle: 'usage',
      startedAt: daysAgo(20),
      expiresAt: daysFromNow(10),
      renewalDate: daysFromNow(10),
      usageCurrent: 0,
      usageLimit: 500,
      usageUnit: 'SMS credits',
      status: 'expiring_soon',
      health: 'degraded',
      actionLabel: 'Check Rider Settings',
      actionUrl: 'https://console.twilio.com',
      internalRoute: '/riders',
      owner: 'Operations',
      notes: 'Currently running in simulator mode. Switch SMS_PROVIDER=twilio in backend env before full public rider launch.',
    },
    {
      name: 'Payment Gateways (JazzCash / EasyPaisa / SadaPay / Card)',
      platform: 'Customer Web',
      category: 'payment',
      billingType: 'paid',
      costAmount: 0,
      costCurrency: 'PKR',
      billingCycle: 'usage',
      startedAt: daysAgo(30),
      expiresAt: daysFromNow(12),
      renewalDate: daysFromNow(12),
      usageCurrent: 1,
      usageLimit: 4,
      usageUnit: 'live merchants',
      status: 'expiring_soon',
      health: 'degraded',
      actionLabel: 'Payment Settings',
      actionUrl: '',
      internalRoute: '/payments',
      owner: 'Finance / Merchant',
      notes: 'Merchant production credentials and webhook verification pending for live card/mobile wallet checkout.',
    },
    {
      name: 'Store Product Stock & Dropship Catalog Sync',
      platform: 'Team / Product',
      category: 'product',
      billingType: 'free',
      costAmount: 0,
      costCurrency: 'PKR',
      billingCycle: 'none',
      startedAt: daysAgo(30),
      expiresAt: daysFromNow(7),
      renewalDate: daysFromNow(7),
      usageCurrent: 12,
      usageLimit: 100,
      usageUnit: 'active SKUs',
      status: 'expiring_soon',
      health: 'healthy',
      actionLabel: 'Review Products',
      actionUrl: '',
      internalRoute: '/products',
      owner: 'Catalog Team',
      notes: 'Weekly inventory & supplier margin review across Customer Web products and 3rd-party vendors.',
    },
  ];
}

function buildStarterTasks() {
  return [
    {
      title: 'Install Windows boot auto-start for NexVora local RPC node',
      platform: 'NexVora',
      category: 'infra',
      priority: 'high',
      status: 'todo',
      assignee: 'Founder / DevOps',
      dueDate: daysFromNow(2),
      internalRoute: '/rpc-node',
      notes: 'Run f:\\bluetooth\\Nexvora\\nexvora-node\\scripts\\install-autostart-windows.ps1 and verify http://127.0.0.1:8545/health.',
    },
    {
      title: 'Connect Cloudflare Tunnel for rpc.nexvora.network & explorer.nexvora.network',
      platform: 'NexVora',
      category: 'integration',
      priority: 'high',
      status: 'todo',
      assignee: 'Founder / DevOps',
      dueDate: daysFromNow(5),
      internalRoute: '/rpc-node',
      externalUrl: 'https://one.dash.cloudflare.com',
      notes: 'Map rpc.nexvora.network -> localhost:8545 and explorer.nexvora.network -> localhost:8546, then toggle Public mode.',
    },
    {
      title: 'Apply & save NexVora Network defaults (74890 / 0x1248a) in Nova Coin Config',
      platform: 'Admin Panel',
      category: 'feature',
      priority: 'critical',
      status: 'in_progress',
      assignee: 'Admin',
      dueDate: daysFromNow(1),
      internalRoute: '/nova-coin',
      notes: 'Click "Apply NexVora Network Defaults" in /nova-coin and save so MongoDB stops returning legacy BSC (56).',
    },
    {
      title: 'Migrate NexVora RPC Node from laptop to 24/7 Cloud VPS using portable USB/Docker package',
      platform: 'Backend / Infra',
      category: 'infra',
      priority: 'medium',
      status: 'todo',
      assignee: 'DevOps',
      dueDate: daysFromNow(21),
      internalRoute: '/rpc-node',
      notes: 'Export with export-portable-usb.ps1 and deploy via docker compose --profile tunnel up -d on a 24/7 VPS.',
    },
    {
      title: 'Configure live JazzCash / EasyPaisa / Card merchant keys & Twilio SMS for Rider OTP',
      platform: 'Customer Web',
      category: 'billing',
      priority: 'high',
      status: 'todo',
      assignee: 'Finance & Ops',
      dueDate: daysFromNow(10),
      internalRoute: '/payments',
      notes: 'Add production merchant credentials in Render backend env and test end-to-end checkout + rider SMS.',
    },
  ];
}

function enrichResource(row) {
  const now = Date.now();
  const startedMs = row.startedAt ? new Date(row.startedAt).getTime() : now;
  const targetExpiry = row.expiresAt || row.renewalDate || null;
  const expiryMs = targetExpiry ? new Date(targetExpiry).getTime() : null;

  const daysElapsed = Math.max(0, Math.floor((now - startedMs) / DAY_MS));
  const daysRemaining = expiryMs !== null ? Math.ceil((expiryMs - now) / DAY_MS) : null;
  const usagePercent =
    row.usageLimit != null && Number(row.usageLimit) > 0 && row.usageCurrent != null
      ? Math.min(999, Math.round((Number(row.usageCurrent) / Number(row.usageLimit)) * 100))
      : null;

  let computedStatus = row.status || 'active';
  if (row.status !== 'paused') {
    if (daysRemaining !== null && daysRemaining < 0) computedStatus = 'expired';
    else if (daysRemaining !== null && daysRemaining <= 14) computedStatus = 'expiring_soon';
    else if (usagePercent !== null && usagePercent >= 80) computedStatus = 'near_limit';
    else computedStatus = 'active';
  }

  return {
    ...row,
    daysElapsed,
    daysRemaining,
    usagePercent,
    computedStatus,
  };
}

// ===========================================================================
// RPC NODE CONTROL ENDPOINTS (/api/admin/ops/rpc)
// ===========================================================================

async function getRpcControl(req, res, next) {
  try {
    const novaConfig = await getOrCreateMainNovaConfig();
    const rpcControl = defaultRpcNodeConfig(novaConfig);
    const metadata = buildCoinMetadataPayload(novaConfig);
    res.json({
      rpcControl,
      activeNetwork: metadata.network,
      testnetNetwork: metadata.testnet,
      metamaskParams: metadata.metamaskParams,
    });
  } catch (err) {
    next(err);
  }
}

async function updateRpcControl(req, res, next) {
  try {
    const novaConfig = await getOrCreateMainNovaConfig();
    const current = defaultRpcNodeConfig(novaConfig);
    const b = req.body || {};

    const nextRpcControl = {
      ...current,
      ...(b.accessMode !== undefined ? { accessMode: b.accessMode === 'public' ? 'public' : 'private' } : {}),
      ...(b.hostingMode !== undefined ? { hostingMode: b.hostingMode === 'vps' ? 'vps' : 'laptop' } : {}),
      ...(b.engineMode !== undefined ? { engineMode: b.engineMode === 'proxy' ? 'proxy' : 'embedded' } : {}),
      ...(b.localRpcUrl !== undefined ? { localRpcUrl: String(b.localRpcUrl).trim().replace(/\/+$/, '') } : {}),
      ...(b.localExplorerUrl !== undefined ? { localExplorerUrl: String(b.localExplorerUrl).trim().replace(/\/+$/, '') } : {}),
      ...(b.publicRpcUrl !== undefined ? { publicRpcUrl: String(b.publicRpcUrl).trim().replace(/\/+$/, '') } : {}),
      ...(b.publicExplorerUrl !== undefined ? { publicExplorerUrl: String(b.publicExplorerUrl).trim().replace(/\/+$/, '') } : {}),
      ...(b.upstreamRpcUrl !== undefined ? { upstreamRpcUrl: String(b.upstreamRpcUrl).trim() } : {}),
      ...(b.maxRamMb !== undefined ? { maxRamMb: Math.max(128, Number(b.maxRamMb) || 512) } : {}),
      ...(b.maxCpuPercent !== undefined ? { maxCpuPercent: Math.min(95, Math.max(20, Number(b.maxCpuPercent) || 75)) } : {}),
      ...(b.rateLimitPerMin !== undefined ? { rateLimitPerMin: Math.max(30, Number(b.rateLimitPerMin) || 300) } : {}),
      ...(b.autoStartEnabled !== undefined ? { autoStartEnabled: Boolean(b.autoStartEnabled) } : {}),
      ...(b.notes !== undefined ? { notes: String(b.notes).trim() } : {}),
      updatedAt: new Date().toISOString(),
    };

    const updateData = { rpcNodeConfig: nextRpcControl };

    if (b.activateInNovaCoin === true) {
      const usePublic = nextRpcControl.accessMode === 'public';
      const activeRpc = usePublic ? nextRpcControl.publicRpcUrl : nextRpcControl.localRpcUrl;
      const activeExplorer = usePublic ? nextRpcControl.publicExplorerUrl : nextRpcControl.localExplorerUrl;
      updateData.networkName = String(b.networkName || NEXVORA_NETWORK_DEFAULTS.mainnet.networkName).trim();
      const cid = Math.max(1, Number(b.chainIdDecimal || NEXVORA_NETWORK_DEFAULTS.mainnet.chainIdDecimal));
      updateData.chainIdDecimal = cid;
      updateData.chainIdHex = `0x${cid.toString(16)}`;
      updateData.rpcUrl = activeRpc;
      updateData.explorerUrl = activeExplorer;
    }

    const updated = await prisma.novaConfig.update({
      where: { id: novaConfig.id },
      data: updateData,
    });

    const metadata = buildCoinMetadataPayload(updated);
    res.json({
      message: b.activateInNovaCoin
        ? `RPC settings saved & activated (${metadata.network.rpcUrl}) in Nova Coin Config!`
        : 'RPC node settings saved.',
      rpcControl: defaultRpcNodeConfig(updated),
      activeNetwork: metadata.network,
      metamaskParams: metadata.metamaskParams,
    });
  } catch (err) {
    next(err);
  }
}

async function probeRpcEndpoint(req, res) {
  const targetUrl = String(req.body?.rpcUrl || '').trim();
  const expectedChainId = Number(req.body?.expectedChainId || NEXVORA_NETWORK_DEFAULTS.mainnet.chainIdDecimal);
  if (!/^https?:\/\/.+/i.test(targetUrl)) {
    return res.status(400).json({ ok: false, error: 'Enter a valid http:// or https:// RPC URL.' });
  }

  const start = Date.now();
  try {
    const [chainRes, blockRes] = await Promise.all([
      axios.post(targetUrl, { jsonrpc: '2.0', id: 1, method: 'eth_chainId', params: [] }, { timeout: 6000 }),
      axios.post(targetUrl, { jsonrpc: '2.0', id: 2, method: 'eth_blockNumber', params: [] }, { timeout: 6000 }),
    ]);
    const latencyMs = Date.now() - start;
    const chainIdHex = chainRes.data?.result || null;
    const chainIdDecimal = chainIdHex ? parseInt(chainIdHex, 16) : null;
    const blockNumberHex = blockRes.data?.result || null;
    const blockNumber = blockNumberHex ? parseInt(blockNumberHex, 16) : null;
    const chainMatches = chainIdDecimal === expectedChainId;

    return res.json({
      ok: Boolean(chainIdHex),
      rpcUrl: targetUrl,
      latencyMs,
      chainIdHex,
      chainIdDecimal,
      expectedChainId,
      chainMatches,
      blockNumber,
      error: chainRes.data?.error?.message || (!chainMatches && chainIdDecimal ? `Chain ID mismatch: expected ${expectedChainId}, RPC returned ${chainIdDecimal}` : null),
    });
  } catch (err) {
    return res.json({
      ok: false,
      rpcUrl: targetUrl,
      latencyMs: Date.now() - start,
      expectedChainId,
      chainMatches: false,
      error: err.response?.data?.error?.message || err.message || 'RPC unreachable (check node is running or Public mode / tunnel is active).',
    });
  }
}

// ===========================================================================
// MASTER RESOURCE, EXPIRY, LIMIT & BILLING TRACKER (/api/admin/ops/resources)
// ===========================================================================

async function listResources(req, res, next) {
  try {
    const count = await prisma.platformResourceItem.count();
    if (count === 0) {
      await prisma.platformResourceItem.createMany({ data: buildStarterResources() });
    }
    const rows = await prisma.platformResourceItem.findMany({ orderBy: [{ updatedAt: 'desc' }] });
    const items = rows.map(enrichResource);

    const summary = {
      total: items.length,
      freeCount: items.filter((i) => i.billingType === 'free' || i.billingType === 'freemium').length,
      paidCount: items.filter((i) => i.billingType === 'paid').length,
      expiredCount: items.filter((i) => i.computedStatus === 'expired').length,
      expiringSoonCount: items.filter((i) => i.computedStatus === 'expiring_soon').length,
      nearLimitCount: items.filter((i) => i.computedStatus === 'near_limit').length,
      monthlyCostUsd: Number(
        items
          .filter((i) => i.costCurrency === 'USD' && i.costAmount > 0)
          .reduce((acc, i) => acc + (i.billingCycle === 'yearly' ? i.costAmount / 12 : i.costAmount), 0)
          .toFixed(2)
      ),
      monthlyCostPkr: Number(
        items
          .filter((i) => i.costCurrency === 'PKR' && i.costAmount > 0)
          .reduce((acc, i) => acc + (i.billingCycle === 'yearly' ? i.costAmount / 12 : i.costAmount), 0)
          .toFixed(0)
      ),
    };

    res.json({ items, summary });
  } catch (err) {
    next(err);
  }
}

function parseOptionalDate(val) {
  if (val === undefined) return undefined;
  if (val === null || String(val).trim() === '') return null;
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? null : d;
}

function parseOptionalFloat(val) {
  if (val === undefined) return undefined;
  if (val === null || String(val).trim() === '') return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

async function createResource(req, res, next) {
  try {
    const b = req.body || {};
    const name = String(b.name || '').trim();
    if (!name) return res.status(400).json({ error: 'Resource name is required.' });

    const created = await prisma.platformResourceItem.create({
      data: {
        name,
        platform: String(b.platform || 'NexVora').trim(),
        category: String(b.category || 'service').trim(),
        billingType: String(b.billingType || 'free').trim(),
        costAmount: Number(b.costAmount) || 0,
        costCurrency: String(b.costCurrency || 'USD').trim().toUpperCase(),
        billingCycle: String(b.billingCycle || 'monthly').trim(),
        startedAt: parseOptionalDate(b.startedAt) || new Date(),
        expiresAt: parseOptionalDate(b.expiresAt) ?? null,
        renewalDate: parseOptionalDate(b.renewalDate) ?? null,
        usageCurrent: parseOptionalFloat(b.usageCurrent) ?? null,
        usageLimit: parseOptionalFloat(b.usageLimit) ?? null,
        usageUnit: b.usageUnit ? String(b.usageUnit).trim() : null,
        status: String(b.status || 'active').trim(),
        health: String(b.health || 'healthy').trim(),
        actionLabel: b.actionLabel ? String(b.actionLabel).trim() : null,
        actionUrl: b.actionUrl ? String(b.actionUrl).trim() : null,
        internalRoute: b.internalRoute ? String(b.internalRoute).trim() : null,
        owner: b.owner ? String(b.owner).trim() : null,
        notes: b.notes ? String(b.notes).trim() : null,
      },
    });
    res.status(201).json({ item: enrichResource(created) });
  } catch (err) {
    next(err);
  }
}

async function updateResource(req, res, next) {
  try {
    const id = asId(req.params.id);
    const b = req.body || {};
    const data = {};
    for (const field of ['name', 'platform', 'category', 'billingType', 'billingCycle', 'status', 'health', 'usageUnit', 'actionLabel', 'actionUrl', 'internalRoute', 'owner', 'notes']) {
      if (b[field] !== undefined) data[field] = b[field] === null ? null : String(b[field]).trim();
    }
    if (b.costAmount !== undefined) data.costAmount = Number(b.costAmount) || 0;
    if (b.costCurrency !== undefined) data.costCurrency = String(b.costCurrency).trim().toUpperCase();
    if (b.startedAt !== undefined) data.startedAt = parseOptionalDate(b.startedAt) || new Date();
    if (b.expiresAt !== undefined) data.expiresAt = parseOptionalDate(b.expiresAt);
    if (b.renewalDate !== undefined) data.renewalDate = parseOptionalDate(b.renewalDate);
    if (b.usageCurrent !== undefined) data.usageCurrent = parseOptionalFloat(b.usageCurrent);
    if (b.usageLimit !== undefined) data.usageLimit = parseOptionalFloat(b.usageLimit);

    const updated = await prisma.platformResourceItem.update({ where: { id }, data });
    res.json({ item: enrichResource(updated) });
  } catch (err) {
    next(err);
  }
}

async function deleteResource(req, res, next) {
  try {
    const id = asId(req.params.id);
    await prisma.platformResourceItem.delete({ where: { id } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

// ===========================================================================
// ONGOING & FUTURE TASKS TRACKER (/api/admin/ops/tasks)
// ===========================================================================

async function listTasks(req, res, next) {
  try {
    const count = await prisma.platformBacklogTask.count();
    if (count === 0) {
      await prisma.platformBacklogTask.createMany({ data: buildStarterTasks() });
    }
    const tasks = await prisma.platformBacklogTask.findMany({ orderBy: [{ createdAt: 'desc' }] });
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
}

async function createTask(req, res, next) {
  try {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    if (!title) return res.status(400).json({ error: 'Task title is required.' });
    const task = await prisma.platformBacklogTask.create({
      data: {
        title,
        platform: String(b.platform || 'NexVora').trim(),
        category: String(b.category || 'feature').trim(),
        priority: String(b.priority || 'medium').trim(),
        status: String(b.status || 'todo').trim(),
        assignee: b.assignee ? String(b.assignee).trim() : null,
        dueDate: parseOptionalDate(b.dueDate) ?? null,
        linkedResourceId: b.linkedResourceId ? String(b.linkedResourceId).trim() : null,
        internalRoute: b.internalRoute ? String(b.internalRoute).trim() : null,
        externalUrl: b.externalUrl ? String(b.externalUrl).trim() : null,
        notes: b.notes ? String(b.notes).trim() : null,
      },
    });
    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
}

async function updateTask(req, res, next) {
  try {
    const id = asId(req.params.id);
    const b = req.body || {};
    const data = {};
    for (const field of ['title', 'platform', 'category', 'priority', 'status', 'assignee', 'linkedResourceId', 'internalRoute', 'externalUrl', 'notes']) {
      if (b[field] !== undefined) data[field] = b[field] === null ? null : String(b[field]).trim();
    }
    if (b.dueDate !== undefined) data.dueDate = parseOptionalDate(b.dueDate);
    const task = await prisma.platformBacklogTask.update({ where: { id }, data });
    res.json({ task });
  } catch (err) {
    next(err);
  }
}

async function deleteTask(req, res, next) {
  try {
    const id = asId(req.params.id);
    await prisma.platformBacklogTask.delete({ where: { id } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getRpcControl,
  updateRpcControl,
  probeRpcEndpoint,
  listResources,
  createResource,
  updateResource,
  deleteResource,
  listTasks,
  createTask,
  updateTask,
  deleteTask,
  enrichResource,
};
