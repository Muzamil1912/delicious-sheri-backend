const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { verifyToken } = require('../utils/jwt');
const { buildCoinMetadataPayload } = require('../config/novaCoinDefaults');
const { automateNewOrder, logAgentActivity } = require('../services/agentAutomation');
const { settleOrderDeliveryAndVendorCryptoPayouts } = require('../services/cryptoSettlement');
const { emitToAdmin, emitToPartner, emitAll } = require('../realtime');
const { getEcosystemState } = require('./auraEcosystem.controller');
const { sendWhatsAppMessage, loadWhatsAppState } = require('../services/whatsappBridge');
const { analyzeProductDescriptor, enqueueJob } = require('../services/auraJobQueue');

function detectMoodAndExpression(text) {
  const s = String(text || '').toLowerCase();
  if (/(angry|furious|terrible|worst|scam|hate|stupid|broken|stuck|wtf|annoyed|useless|frustrated)/i.test(s)) {
    return {
      mood: 'angry',
      toneProfile: 'calm-empathetic-resolver',
      sticker: { key: 'calm-hug', emoji: '🫶', label: 'Calming & Fixing Immediately' },
      prefix: "I hear your frustration and I'm right on it—let's fix this smoothly for you. ",
    };
  }
  if (/(sad|upset|worried|lost|help me|cry|sorry|confused|scared|stressed|problem|issue|failed)/i.test(s)) {
    return {
      mood: 'sad',
      toneProfile: 'warm-supportive-guide',
      sticker: { key: 'support-heart', emoji: '💛', label: 'Here to Support You' },
      prefix: "Don't worry at all—I've got your back and we'll sort this out step by step. ",
    };
  }
  if (/(awesome|amazing|love|thanks|thank you|great|happy|yay|cool|perfect|nice|wow|brilliant)/i.test(s)) {
    return {
      mood: 'happy',
      toneProfile: 'upbeat-celebratory',
      sticker: { key: 'sparkle-joy', emoji: '✨😄', label: 'Celebrating With You' },
      prefix: "Love that energy! ",
    };
  }
  if (/(excited|launch|video|3d|cartoon|animate|build|create|magic|super)/i.test(s)) {
    return {
      mood: 'excited',
      toneProfile: 'creative-enthusiast',
      sticker: { key: 'rocket-create', emoji: '🚀🎨', label: 'Creative Mode Active' },
      prefix: "Let's build something awesome! ",
    };
  }
  return {
    mood: 'calm',
    toneProfile: 'adaptive-friendly',
    sticker: { key: 'aura-ready', emoji: '🤖🌟', label: 'AURA Ready' },
    prefix: '',
  };
}

function getModuleUrls() {
  return {
    customer: process.env.CUSTOMER_URL || 'https://delicious-sheri.web.app',
    admin: process.env.ADMIN_URL || 'https://delicious-sheri-admin.web.app',
    rider: process.env.RIDER_URL || 'https://delicious-sheri-riders.web.app',
    nexvora: process.env.NEXVORA_URL || 'https://nova-coin-d74c9.web.app',
  };
}

async function resolveCallerContext(req) {
  const ctx = {
    role: 'guest',
    userId: null,
    riderId: null,
    vendorId: null,
    email: null,
    name: 'Visitor',
  };

  const rawAuth = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7).trim()
    : null;
  const tokens = [
    rawAuth,
    req.cookies?.ds_admin_token,
    req.cookies?.ds_rider_token,
    req.cookies?.ds_token,
  ].filter(Boolean);

  for (const tok of tokens) {
    try {
      const dec = verifyToken(tok);
      if (dec.role === 'admin' || dec.role === 'superadmin') {
        ctx.role = 'admin';
        ctx.userId = dec.id || null;
        ctx.name = dec.username || 'Admin';
        return ctx;
      }
      if (dec.role === 'rider') {
        ctx.role = 'rider';
        ctx.riderId = dec.id || null;
        return ctx;
      }
      if (dec.role === 'partner') {
        ctx.role = 'partner';
        ctx.vendorId = dec.id || null;
        ctx.email = dec.email ? String(dec.email).toLowerCase() : null;
        ctx.name = dec.name || 'Partner';
        return ctx;
      }
      if (dec.id) {
        ctx.role = 'customer';
        ctx.userId = dec.id;
        ctx.email = dec.email ? String(dec.email).toLowerCase() : null;
        ctx.name = dec.name || 'Customer';
        return ctx;
      }
    } catch {
      // ignore non-local JWT (e.g. Firebase ID token)
    }
  }

  if (rawAuth && rawAuth.split('.').length === 3) {
    try {
      const payload = JSON.parse(Buffer.from(rawAuth.split('.')[1], 'base64url').toString('utf8'));
      if (payload?.email) {
        ctx.role = 'nova';
        ctx.email = String(payload.email).trim().toLowerCase();
        ctx.name = payload.name || ctx.email.split('@')[0];
      }
    } catch {
      // ignore
    }
  }

  return ctx;
}

async function gatherLiveTelemetry(ctx) {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [config, todayOrders, activeOrders, onlineRiders, totalRiders, pendingProducts, pendingAds, recentLogs] =
    await Promise.all([
      prisma.novaConfig.findUnique({ where: { key: 'main' } }).catch(() => null),
      prisma.order.findMany({
        where: { createdAt: { gte: startOfDay }, orderStatus: { not: 'cancelled' } },
        select: { id: true, orderNumber: true, total: true, paymentMethod: true, paymentStatus: true, orderStatus: true },
      }),
      prisma.order.findMany({
        where: { orderStatus: { in: ['received', 'preparing', 'out_for_delivery'] } },
        select: { id: true, orderNumber: true, city: true, orderStatus: true, riderId: true, total: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
        take: 25,
      }),
      prisma.rider.findMany({
        where: { status: 'approved', isOnline: true },
        select: { id: true, fullName: true, phone: true, lastLat: true, lastLng: true },
      }),
      prisma.rider.count({ where: { status: 'approved' } }),
      prisma.product.count({ where: { approvalStatus: 'pending' } }).catch(() => 0),
      prisma.novaAd.count({ where: { approvalStatus: 'pending' } }).catch(() => 0),
      prisma.agentActivityLog.findMany({ orderBy: { createdAt: 'desc' }, take: 15 }).catch(() => []),
    ]);

  const dailySalesPkr = todayOrders.reduce((s, o) => s + Number(o.total || 0), 0);
  const coinValuePkr = Math.max(0.01, Number(config?.coinValuePkr) || 28);
  const dailySalesNvx = Number((dailySalesPkr / coinValuePkr).toFixed(4));

  let personal = {};
  if (ctx.riderId) {
    const [rider, riderActive] = await Promise.all([
      prisma.rider.findUnique({ where: { id: ctx.riderId }, select: { id: true, fullName: true, isOnline: true } }),
      prisma.order.findFirst({
        where: { riderId: ctx.riderId, orderStatus: { in: ['preparing', 'out_for_delivery'] } },
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    personal = { rider, riderActiveOrder: riderActive };
  } else if (ctx.role !== 'admin' && (ctx.email || (ctx.userId && /^[0-9a-fA-F]{24}$/.test(String(ctx.userId))))) {
    const validUid = ctx.userId && /^[0-9a-fA-F]{24}$/.test(String(ctx.userId)) ? ctx.userId : null;
    const [novaAcc, myOrders] = await Promise.all([
      ctx.email ? prisma.novaAccount.findUnique({ where: { email: ctx.email } }).catch(() => null) : null,
      validUid || ctx.email
        ? prisma.order.findMany({
            where: validUid ? { userId: validUid } : { guestEmail: ctx.email },
            orderBy: { createdAt: 'desc' },
            take: 5,
          }).catch(() => [])
        : [],
    ]);
    personal = {
      nvxBalance: novaAcc ? Number(novaAcc.balance || 0) : 0,
      walletAddress: novaAcc?.walletAddress || null,
      recentOrders: myOrders,
    };
  }

  return {
    agentName: config?.agentName || 'AURA',
    coinValuePkr,
    coinValueUsd: Number(config?.coinValueUsd) || 0.1,
    dailyOrderCount: todayOrders.length,
    dailySalesPkr: Number(dailySalesPkr.toFixed(2)),
    dailySalesNvx,
    activeOrderCount: activeOrders.length,
    activeOrders,
    onlineRidersCount: onlineRiders.length,
    onlineRiders,
    approvedRidersCount: totalRiders,
    pendingProductsCount: pendingProducts,
    pendingAdsCount: pendingAds,
    recentLogs,
    personal,
    config,
  };
}

function detectSpatialMove(lower) {
  if (/(admin\s*panel|customer\s*view|rider\s*(module|portal|dashboard)|partner|nexvora|nova\s*coin|transaction)/i.test(lower)) {
    return null;
  }
  const wantsMove =
    /\b(move|walk|go|slide|glide|jump|dock|pin)\b/i.test(lower) &&
    /(sidebar|top\s*left|top\s*right|bottom\s*left|bottom\s*right|center|middle|corner|header|\bleft\b|\bright\b|\bmenu\b)/i.test(lower);
  if (!wantsMove) return null;
  if (lower.includes('sidebar') || /\bmenu\b/.test(lower)) return { type: 'move', target: 'sidebar' };
  if (lower.includes('header')) return { type: 'move', target: 'header' };
  if (lower.includes('center') || lower.includes('middle')) return { type: 'move', target: 'center' };
  if (lower.includes('top') && lower.includes('left')) return { type: 'move', target: 'top-left' };
  if (lower.includes('top')) return { type: 'move', target: 'top-right' };
  if (lower.includes('bottom') && lower.includes('left')) return { type: 'move', target: 'bottom-left' };
  if (lower.includes('left')) return { type: 'move', target: 'bottom-left' };
  return { type: 'move', target: 'bottom-right' };
}

function detectNavigationTarget(lower, currentModule) {
  const navIntent = /\b(open|go\s+to|navigate|switch\s+to|show\s+me|take\s+me\s+to|visit)\b/i.test(lower);
  if (!navIntent) return null;

  if (lower.includes('nova coin') || lower.includes('coin config') || lower.includes('token config') || lower.includes('contract metadata')) {
    return { type: 'navigate', module: 'admin', path: '/nova-coin', label: 'Admin Nova Coin Configuration' };
  }
  if (lower.includes('partner') || lower.includes('advertiser') || lower.includes('vendor portal') || lower.includes('sell with us')) {
    const mod = lower.includes('customer') || currentModule === 'customer' ? 'customer' : 'admin';
    return {
      type: 'navigate',
      module: mod,
      path: mod === 'admin' && lower.includes('approval') ? '/partner-approvals' : '/partner-portal',
      label: 'Third-Party Vendor & Advertising Portal',
    };
  }
  if (lower.includes('transaction') || lower.includes('history') || lower.includes('receipts')) {
    return { type: 'navigate', module: currentModule || 'customer', path: '/transactions', label: 'Transaction History' };
  }
  if (lower.includes('rider module') || lower.includes('rider portal') || lower.includes('rider view') || lower.includes('rider dashboard')) {
    return { type: 'navigate', module: 'rider', path: '/dashboard', label: 'Rider Module' };
  }
  if (lower.includes('admin panel') || lower.includes('admin view') || lower.includes('admin dashboard')) {
    return { type: 'navigate', module: 'admin', path: '/dashboard', label: 'Admin Panel' };
  }
  if (lower.includes('customer view') || lower.includes('customer web') || lower.includes('storefront')) {
    return { type: 'navigate', module: 'customer', path: '/shop', label: 'Customer Web Interface' };
  }
  if (lower.includes('nexvora') || lower.includes('mining') || lower.includes('wallet') || lower.includes('trade') || lower.includes('swap')) {
    let path = '/dashboard';
    if (lower.includes('mining')) path = '/mining';
    else if (lower.includes('wallet')) path = '/wallet';
    else if (lower.includes('trade') || lower.includes('swap')) path = '/trade';
    return { type: 'navigate', module: 'nexvora', path, label: `NexVora ${path.slice(1)}` };
  }
  if (lower.includes('checkout')) return { type: 'navigate', module: 'customer', path: '/checkout', label: 'Customer Checkout' };
  if (lower.includes('shop')) return { type: 'navigate', module: 'customer', path: '/shop', label: 'Customer Shop' };
  if (lower.includes('track order') || lower.includes('orders')) {
    return {
      type: 'navigate',
      module: currentModule === 'admin' ? 'admin' : 'customer',
      path: currentModule === 'admin' ? '/orders' : '/track-order',
      label: currentModule === 'admin' ? 'Admin Orders' : 'Order Tracking',
    };
  }
  return null;
}

async function getState(req, res, next) {
  try {
    const ctx = await resolveCallerContext(req);
    const telemetry = await gatherLiveTelemetry(ctx);
    res.json({
      agent: {
        name: telemetry.agentName,
        title: 'Autonomous Central AI Coordinator',
        status: 'online',
        capabilities: [
          'Cross-module navigation & movable UI avatar',
          'Voice & live operational telemetry queries',
          'Autonomous order verification, courier dispatch & rider routing',
          'Multi-wallet NVX settlement & OS data report exports',
        ],
      },
      caller: { role: ctx.role, name: ctx.name, email: ctx.email },
      modules: getModuleUrls(),
      telemetry: {
        dailyOrderCount: telemetry.dailyOrderCount,
        dailySalesPkr: telemetry.dailySalesPkr,
        dailySalesNvx: telemetry.dailySalesNvx,
        activeOrderCount: telemetry.activeOrderCount,
        onlineRidersCount: telemetry.onlineRidersCount,
        approvedRidersCount: telemetry.approvedRidersCount,
        pendingProductsCount: telemetry.pendingProductsCount,
        pendingAdsCount: telemetry.pendingAdsCount,
        coinValuePkr: telemetry.coinValuePkr,
        coinValueUsd: telemetry.coinValueUsd,
        personal: telemetry.personal,
      },
      recentActivity: telemetry.recentLogs,
    });
  } catch (err) {
    next(err);
  }
}

async function chat(req, res, next) {
  try {
    const { message = '', currentModule = 'customer', currentPath = '/', sessionId = 'global' } = req.body || {};
    const prompt = String(message).trim();
    if (!prompt) return res.status(400).json({ error: 'Enter a message or command for AURA.' });

    const lower = prompt.toLowerCase();
    const ctx = await resolveCallerContext(req);
    const telemetry = await gatherLiveTelemetry(ctx);

    let reply = '';
    const uiActions = [];
    let executedAction = null;

    // 1. Spatial movement on screen
    const moveAction = detectSpatialMove(lower);
    if (moveAction) {
      uiActions.push(moveAction);
      reply = `Moving to ${moveAction.target.replace('-', ' ')} now.`;
    }

    // 2. OS / Browser File Exports (real data files)
    if (!moveAction && /\b(export|download|save)\b/i.test(lower) && /(sales|order|transaction|history|metadata|coin)/i.test(lower)) {
      if (lower.includes('coin') || lower.includes('metadata')) {
        const meta = buildCoinMetadataPayload(telemetry.config);
        uiActions.push({
          type: 'download_file',
          filename: 'nova-coin-metadata.json',
          mimeType: 'application/json',
          content: JSON.stringify(meta, null, 2),
        });
        reply = `Generated **nova-coin-metadata.json** with Contract Address, Symbol (${meta.symbol}), Decimals (${meta.decimals}), Chain ID (${meta.network.chainId}), RPC, Logo URI, and full ABI.`;
      } else if (lower.includes('transaction') || lower.includes('history')) {
        const txs = await prisma.platformTransaction.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
        uiActions.push({
          type: 'download_file',
          filename: `platform-transactions-${new Date().toISOString().slice(0, 10)}.json`,
          mimeType: 'application/json',
          content: JSON.stringify(txs, null, 2),
        });
        reply = `Exported ${txs.length} platform transaction records to JSON.`;
      } else {
        const orders = await prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 150 });
        const csvLines = [
          'OrderNumber,Status,PaymentMethod,PaymentStatus,TotalPKR,City,CreatedAt',
          ...orders.map((o) =>
            [
              o.orderNumber,
              o.orderStatus,
              o.paymentMethod,
              o.paymentStatus,
              o.total,
              `"${String(o.city || '').replace(/"/g, '""')}"`,
              new Date(o.createdAt).toISOString(),
            ].join(',')
          ),
        ];
        uiActions.push({
          type: 'download_file',
          filename: `sales-report-${new Date().toISOString().slice(0, 10)}.csv`,
          mimeType: 'text/csv',
          content: csvLines.join('\n'),
        });
        reply = `Generated sales CSV report (**${orders.length} orders**) and started file download.`;
      }
      await logAgentActivity({
        sessionId,
        actorRole: ctx.role,
        actionType: 'command_executed',
        summary: `AURA exported ${uiActions[0].filename} for ${ctx.role}.`,
      });
    }

    // 3. Autonomous Operational Commands (Admin / Rider / Customer)
    if (!reply && ctx.role === 'admin' && /\bapprove\b/i.test(lower) && /(ad|ads|product|partner)/i.test(lower)) {
      let approvedProducts = 0;
      let approvedAds = 0;
      if (lower.includes('product') || lower.includes('all')) {
        const pendingP = await prisma.product.findMany({ where: { approvalStatus: 'pending' } });
        if (pendingP.length > 0) {
          await prisma.product.updateMany({
            where: { approvalStatus: 'pending' },
            data: { approvalStatus: 'approved', isActive: true },
          });
          approvedProducts = pendingP.length;
        }
      }
      if (lower.includes('ad') || lower.includes('all')) {
        const pendingA = await prisma.novaAd.findMany({ where: { approvalStatus: 'pending' } });
        if (pendingA.length > 0) {
          await prisma.novaAd.updateMany({
            where: { approvalStatus: 'pending' },
            data: { approvalStatus: 'approved', isActive: true },
          });
          approvedAds = pendingA.length;
          pendingA.forEach((ad) => {
            if (ad.vendorId) emitToPartner(ad.vendorId, 'partner:ad-reviewed', { adId: ad.id, status: 'approved' });
          });
        }
      }
      executedAction = { approvedProducts, approvedAds };
      await logAgentActivity({
        sessionId,
        actorRole: 'admin',
        actionType: 'command_executed',
        summary: `AURA approved ${approvedProducts} pending vendor product(s) and ${approvedAds} pending ad(s).`,
      });
      reply = `Done! Approved **${approvedProducts} product(s)** and **${approvedAds} ad(s)**. They are now live across the marketplace.`;
    }

    if (!reply && ctx.role === 'admin' && /\b(dispatch|assign)\b/i.test(lower) && /(order|rider)/i.test(lower)) {
      const unassigned = await prisma.order.findMany({
        where: { orderStatus: { in: ['received', 'preparing'] }, riderId: null, shippingMethod: 'local_rider' },
        take: 10,
      });
      let dispatched = 0;
      for (const ord of unassigned) {
        const resOrd = await automateNewOrder(ord.id);
        if (resOrd?.riderId) dispatched += 1;
      }
      executedAction = { checked: unassigned.length, dispatched };
      reply = `AURA scanned ${unassigned.length} unassigned local orders and automatically dispatched **${dispatched}** to online riders.`;
    }

    if (!reply && ctx.role === 'admin' && /\bdeliver(ed)?\b/i.test(lower) && /DS-[A-Z0-9-]+/i.test(prompt)) {
      const match = prompt.match(/DS-[A-Z0-9-]+/i);
      const ordNo = match[0].toUpperCase();
      const ord = await prisma.order.findUnique({ where: { orderNumber: ordNo } });
      if (ord) {
        await prisma.order.update({
          where: { id: ord.id },
          data: { orderStatus: 'delivered', deliveryConfirmedAt: new Date(), returnLocked: true, etaText: 'Delivered' },
        });
        const settlement = await settleOrderDeliveryAndVendorCryptoPayouts(ord.id, 'aura-admin-command');
        executedAction = { orderNumber: ordNo, payouts: settlement.receipts.length };
        reply = `Order **${ordNo}** marked Delivered and settled (${settlement.receipts.length} automated crypto/wallet payout receipt(s) broadcast).`;
      } else {
        reply = `Could not find order **${ordNo}**.`;
      }
    }

    if (!reply && ctx.role === 'rider' && ctx.riderId && /\b(online|offline|arrived|accept)\b/i.test(lower)) {
      if (lower.includes('online') || lower.includes('offline')) {
        const nextOnline = lower.includes('online');
        await prisma.rider.update({ where: { id: ctx.riderId }, data: { isOnline: nextOnline } });
        executedAction = { isOnline: nextOnline };
        reply = `Your Rider status is now **${nextOnline ? 'Online & Ready for Auto-Dispatch' : 'Offline'}**.`;
      }
    }

    // 4. Cross-Module / Page Navigation
    const navAction = detectNavigationTarget(lower, currentModule);
    if (navAction) {
      uiActions.push(navAction);
      await logAgentActivity({
        sessionId,
        actorRole: ctx.role,
        actionType: 'navigation',
        summary: `AURA navigated ${ctx.role} from ${currentModule}${currentPath} -> ${navAction.module}${navAction.path}.`,
      });
      if (!reply) {
        reply = `Opening **${navAction.label}** (${navAction.module} -> \`${navAction.path}\`)...`;
      }
    }

    // 5. Real-time Telemetry / Status Queries
    if (!reply && /(daily sales|sales|revenue|today|earnings)/i.test(lower)) {
      reply =
        `Today's Live Snapshot:\n` +
        `• Orders Today: **${telemetry.dailyOrderCount}**\n` +
        `• Daily Revenue: **Rs ${telemetry.dailySalesPkr.toLocaleString()}** (≈ **${telemetry.dailySalesNvx} NVX** at Rs ${telemetry.coinValuePkr}/NVX)\n` +
        `• Active In-Progress Orders: **${telemetry.activeOrderCount}**`;
    } else if (!reply && /(rider|courier|delivery status)/i.test(lower)) {
      if (ctx.role === 'rider' && telemetry.personal.rider) {
        const act = telemetry.personal.riderActiveOrder;
        reply = act
          ? `You are **${telemetry.personal.rider.isOnline ? 'Online' : 'Offline'}**. Active order: **${act.orderNumber}** (${act.orderStatus}) to ${act.shippingAddress}, ${act.city}.`
          : `You are **${telemetry.personal.rider.isOnline ? 'Online' : 'Offline'}** with no active delivery right now.`;
      } else {
        const riderNames = telemetry.onlineRiders.slice(0, 5).map((r) => r.fullName).join(', ');
        reply =
          `Fleet Status:\n` +
          `• Online Riders: **${telemetry.onlineRidersCount} / ${telemetry.approvedRidersCount}**${riderNames ? ` (${riderNames})` : ''}\n` +
          `• Active Orders: **${telemetry.activeOrderCount}**`;
      }
    } else if (!reply && /(active order|orders|track|ds-)/i.test(lower)) {
      const codeMatch = prompt.match(/DS-[A-Z0-9-]+/i);
      if (codeMatch) {
        const ord = await prisma.order.findUnique({ where: { orderNumber: codeMatch[0].toUpperCase() } });
        if (ord) {
          reply = `Order **${ord.orderNumber}** is **${ord.orderStatus.replace(/_/g, ' ')}** (${ord.paymentMethod.toUpperCase()} — ${ord.paymentStatus}). Location: ${ord.currentLocationLabel || ord.city}.`;
        } else {
          reply = `Order **${codeMatch[0].toUpperCase()}** was not found.`;
        }
      } else if (telemetry.activeOrders.length > 0) {
        const summaryLines = telemetry.activeOrders
          .slice(0, 4)
          .map((o) => `• ${o.orderNumber} (${o.city}) — ${o.orderStatus.replace(/_/g, ' ')} [Rs ${o.total}]`)
          .join('\n');
        reply = `There are **${telemetry.activeOrderCount} active orders**:\n${summaryLines}`;
      } else {
        reply = 'All orders are currently settled — **0 active orders** waiting.';
      }
    } else if (!reply && /(pending|approval|ad|partner|vendor)/i.test(lower)) {
      reply =
        `Partner Queue:\n` +
        `• Pending Vendor Products: **${telemetry.pendingProductsCount}**\n` +
        `• Pending Third-Party Ads: **${telemetry.pendingAdsCount}**\n` +
        `Say **"open Partner Portal approvals"** to review them or **"approve all pending ads"** as Admin.`;
    } else if (!reply && /(balance|nvx|coin|wallet|price)/i.test(lower)) {
      reply =
        `Nova Coin (NVX) Rate: **$${telemetry.coinValueUsd} USD / Rs ${telemetry.coinValuePkr} PKR per NVX**.\n` +
        (ctx.email
          ? `Your linked wallet (${telemetry.personal.walletAddress || ctx.email}) holds **${Number(telemetry.personal.nvxBalance || 0).toFixed(4)} NVX**.`
          : 'Sign in with your Nexora account or MetaMask to view your live wallet balance.');
    }

    const moodMeta = detectMoodAndExpression(prompt);
    const { ecosystem } = await getEcosystemState().catch(() => ({ ecosystem: { model: { version: '2.4.0' } } }));
    const attachment = req.body?.attachment && typeof req.body.attachment === 'object' ? req.body.attachment : null;

    // 4a. Direct WhatsApp Admin Messaging / Follow-up Intent
    if (!reply && /(whatsapp|wa\.me|notify admin|message admin|follow.?up.*whatsapp|whatsapp.*follow.?up)/i.test(lower)) {
      const { wa } = await loadWhatsAppState().catch(() => ({ wa: {} }));
      const isFollowUp = /follow.?up|remind|schedule|later|minute/i.test(lower);
      const minsMatch = lower.match(/(\d+)\s*(min|minute)/i);
      const delayMin = minsMatch ? Math.max(1, Number(minsMatch[1])) : Number(wa.followUpMinutes || 15);
      const msgBody = `🤖 Aura AI (${ctx.role}): ${prompt}\n📊 Live Snapshot: ${telemetry.activeOrderCount} active orders · Rs ${telemetry.dailySalesPkr.toLocaleString()} today.`;
      if (isFollowUp) {
        const job = await enqueueJob({
          type: 'whatsapp_followup',
          title: `Aura WhatsApp Follow-Up (${delayMin}m)`,
          payload: { to: wa.adminPhone || '', message: msgBody },
          createdBy: ctx.role,
          runAfterSeconds: delayMin * 60,
          notifyWhatsApp: false,
        });
        executedAction = { type: 'whatsapp_followup', jobId: job.id };
        reply = `${moodMeta.prefix}Scheduled an automated **WhatsApp Admin follow-up** in **${delayMin} minute(s)** via the Continuous Online Queue (Job \`${job.id}\`).`;
      } else {
        const waLog = await sendWhatsAppMessage({
          to: wa.adminPhone || '',
          message: msgBody,
          category: 'aura_chat_direct',
        });
        executedAction = { type: 'whatsapp_sent', deliveryStatus: waLog.deliveryStatus, waLink: waLog.waLink };
        reply = `${moodMeta.prefix}Dispatched your **WhatsApp notification** to Admin (**${waLog.deliveryStatus}**). Direct chat link ready if you also want to open WhatsApp Web/App.`;
      }
    }

    // 4a-2. Multimodal Attachment / Product Studio Auto-Detection from Chat
    if (!reply && attachment) {
      const isImage = String(attachment.mimeType || '').startsWith('image/') || attachment.sourceType === 'camera' || attachment.sourceType === 'screen';
      if (isImage) {
        const analysis = analyzeProductDescriptor({
          title: attachment.name || prompt,
          sourceType: attachment.sourceType || 'upload',
          colors: attachment.colors || [],
          dimensions: attachment.dimensions || {},
          stylePreset: /anime|cartoon|manga|ghibli|cyberpunk/i.test(lower) ? 'anime-cel' : 'luxury-studio',
          notes: prompt,
        });
        const job = await enqueueJob({
          type: 'product_studio_pipeline',
          title: `Auto Product Studio: ${analysis.detectedProductName}`,
          payload: {
            title: analysis.detectedProductName,
            category: analysis.inferredCategory,
            sourceType: attachment.sourceType || 'upload',
            colors: analysis.dominantPalette,
            stylePreset: /anime|cartoon|manga/i.test(lower) ? 'anime-cel' : 'luxury-studio',
            notes: prompt,
          },
          createdBy: ctx.role,
          notifyWhatsApp: true,
        });
        executedAction = { type: 'product_studio_auto', jobId: job.id, analysis };
        reply =
          `${moodMeta.prefix}Detected **${analysis.detectedProductName}** (${analysis.inferredCategory}) from your ${attachment.sourceType || 'upload'}!\n` +
          `• Generated **Studio Clean**, **Luxury Gold**, and **Anime Stylized** variants\n` +
          `• Prepared commercial voiceover script & queued background job \`${job.id}\` (auto-notifies Admin on WhatsApp).`;
      } else {
        reply =
          `${moodMeta.prefix}Received document/asset **${attachment.name || 'file'}** (${attachment.mimeType || 'asset'}). I've attached it to your Aura session context and can summarize, automate tasks, or notify Admin on WhatsApp.`;
      }
    }

    // 4b. Aura Ecosystem intents: Creative Studio, Aura Hub, Web Agent, Desktop Control, Support, Transactions
    if (!reply && /(creative|photo edit|image edit|video|cartoon|anime|3d|animation|blender)/i.test(lower)) {
      if (ctx.role === 'admin') {
        uiActions.push({ type: 'navigate', module: 'admin', path: '/creative-studio', label: 'Creative AI Studio' });
      }
      reply =
        `${moodMeta.prefix}Opening **Creative AI Studio** — you can enhance photos/product images, compose 3D animations or long-form 60-90 minute videos with custom camera angles, synced dialogue, and brand logos, or connect Blender/FFmpeg/ComfyUI.`;
    } else if (!reply && /(optimize ai|train model|usb|portable|migrate|cloud server|desktop control|mouse|web agent|connect.*site)/i.test(lower)) {
      if (ctx.role === 'admin') {
        uiActions.push({ type: 'navigate', module: 'admin', path: '/aura-hub', label: 'Aura AI Hub' });
      }
      reply =
        `${moodMeta.prefix}Opening **Aura AI Ecosystem Hub** (Model **v${ecosystem?.model?.version || '2.4.0'}**) — manage One-Click AI Optimization, Multi-Site Web Agent plans, Desktop Control Companion, USB Portable export, and Cloud Migration.`;
    } else if (!reply && /(stuck|pending|failed).*(tx|transaction|transfer|payment|coin|nvx|metamask)/i.test(lower)) {
      uiActions.push({ type: 'navigate', module: currentModule === 'admin' ? 'admin' : currentModule, path: '/transactions', label: 'Transaction Diagnostics' });
      reply =
        `${moodMeta.prefix}I opened **Transaction History & Diagnostics**. Click any pending or failed transaction to see whether it is waiting on **Wallet / MetaMask**, **Network / RPC Routing**, or **Admin Panel Approval**, plus copy a shareable receipt link.`;
    }

    // 6. Default helpful response summarizing live ecosystem state
    if (!reply) {
      reply =
        `${moodMeta.prefix}I'm **${telemetry.agentName}** (v${ecosystem?.model?.version || '2.4.0'}), your adaptive AI coordinator across **Customer Web**, **Rider Portal**, **Admin Panel**, and **NexVora**.\n` +
        `Live status: **${telemetry.activeOrderCount} active orders**, **Rs ${telemetry.dailySalesPkr.toLocaleString()} today**, **${telemetry.onlineRidersCount} online riders**.\n` +
        `Try: *"daily sales"*, *"open Creative Studio"*, *"open Aura Hub"*, *"check stuck transaction"*, *"connect to website"*, or *"move to the sidebar"*.`;
    } else if (moodMeta.prefix && !reply.startsWith(moodMeta.prefix)) {
      reply = `${moodMeta.prefix}${reply}`;
    }

    emitAll('agent:reply', { sessionId, role: ctx.role, mood: moodMeta.mood, summary: reply.slice(0, 120) });

    res.json({
      agentName: telemetry.agentName,
      modelVersion: ecosystem?.model?.version || '2.4.0',
      mood: moodMeta.mood,
      toneProfile: moodMeta.toneProfile,
      sticker: moodMeta.sticker,
      reply,
      uiActions,
      executedAction,
      modules: getModuleUrls(),
      telemetry: {
        dailyOrderCount: telemetry.dailyOrderCount,
        dailySalesPkr: telemetry.dailySalesPkr,
        activeOrderCount: telemetry.activeOrderCount,
        onlineRidersCount: telemetry.onlineRidersCount,
        pendingProductsCount: telemetry.pendingProductsCount,
        pendingAdsCount: telemetry.pendingAdsCount,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getState,
  chat,
};
