const prisma = require('../utils/db');
const { verifyToken } = require('../utils/jwt');
const { formatReceipt, isPopupEligibleReceipt } = require('../services/transactionBus');

async function resolveOptionalIdentity(req) {
  const identity = { isAdmin: false, userId: null, email: null, riderId: null, vendorId: null, novaAccountId: null };
  const rawAuth = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7).trim()
    : null;

  const candidates = [
    rawAuth,
    req.cookies?.ds_admin_token,
    req.cookies?.ds_rider_token,
    req.cookies?.ds_token,
  ].filter(Boolean);

  for (const token of candidates) {
    try {
      const decoded = verifyToken(token);
      if (decoded.role === 'admin' || decoded.role === 'superadmin') identity.isAdmin = true;
      else if (decoded.role === 'rider') identity.riderId = decoded.id;
      else if (decoded.role === 'partner') {
        identity.vendorId = decoded.id;
        if (decoded.email) identity.email = String(decoded.email).toLowerCase();
      } else if (decoded.id) {
        identity.userId = decoded.id;
        if (decoded.email) identity.email = String(decoded.email).toLowerCase();
      }
    } catch {
      // May be a Firebase ID token; resolve below
    }
  }

  // Try Firebase ID token payload if not verified as local JWT
  if (!identity.email && rawAuth && rawAuth.split('.').length === 3) {
    try {
      const payload = JSON.parse(Buffer.from(rawAuth.split('.')[1], 'base64url').toString('utf8'));
      if (payload?.email) {
        identity.email = String(payload.email).trim().toLowerCase();
      }
    } catch {
      // ignore
    }
  }

  if (identity.email && !identity.novaAccountId) {
    const acc = await prisma.novaAccount.findUnique({ where: { email: identity.email }, select: { id: true } }).catch(() => null);
    if (acc) identity.novaAccountId = acc.id;
  }

  return identity;
}

function classifyBucket(row) {
  const cat = String(row?.category || '').toLowerCase();
  const title = String(row?.title || '').toLowerCase();
  const note = String(row?.note || '').toLowerCase();
  const isBonus =
    /bonus|reward|mining|ad_reward|ad_bonus|referral|airdrop|survey|streak|faucet|daily_reward|cashback/.test(cat) ||
    /bonus|mining reward|ad mining|referral reward|daily reward|airdrop|cloud mining/.test(`${title} ${note}`);
  return isBonus ? 'bonus' : 'main';
}

function buildDiagnostics(row) {
  const status = String(row?.status || 'completed').toLowerCase();
  const method = String(row?.paymentMethod || row?.walletType || '').toLowerCase();
  const isCrypto = method.includes('metamask') || method.includes('nvx') || method.includes('nexora') || String(row?.currency || '').toUpperCase() === 'NVX';
  const ageMin = row?.timestamp ? Math.max(0, Math.round((Date.now() - new Date(row.timestamp).getTime()) / 60000)) : 0;

  if (status === 'completed' || status === 'approved' || status === 'paid') {
    return {
      stage: 'Confirmed & Settled',
      responsibleArea: 'Completed',
      severity: 'ok',
      plainReason: 'Transaction completed smoothly with no issues.',
      recommendedAction: 'You can copy the shareable receipt link or preview the receipt image anytime.',
      steps: [
        { label: 'Initiated', state: 'done' },
        { label: isCrypto ? 'Wallet / RPC Verified' : 'Payment Verified', state: 'done' },
        { label: 'Platform Routing', state: 'done' },
        { label: 'Settled', state: 'done' },
      ],
    };
  }

  if (status === 'failed' || status === 'rejected' || status === 'cancelled') {
    const isWalletIssue = isCrypto && !row?.onChainTxHash;
    const isAdminReject = status === 'rejected' || String(row?.category || '').includes('payout');
    return {
      stage: isAdminReject ? 'Declined during Admin Review' : isWalletIssue ? 'Stopped at Wallet Signature' : 'Failed during Network / Gateway Routing',
      responsibleArea: isAdminReject ? 'Admin Panel Approval' : isWalletIssue ? 'Wallet / MetaMask' : 'Website / Network Routing',
      severity: 'error',
      plainReason: isAdminReject
        ? 'An administrator declined or cancelled this payout/request. Check the transaction note or contact Support.'
        : isWalletIssue
        ? 'MetaMask or wallet signing did not complete (cancelled, wrong Chain ID 74890, or insufficient balance/gas).'
        : 'The payment gateway or RPC node did not confirm this transaction in time.',
      recommendedAction: isWalletIssue
        ? 'Open MetaMask, switch to NexVora Network (Chain ID 74890), verify balance, and retry.'
        : isAdminReject
        ? 'Open Help & Support with your TxRef to request a review.'
        : 'Check RPC Node status or retry from your wallet/checkout page.',
      steps: [
        { label: 'Initiated', state: 'done' },
        { label: isCrypto ? 'Wallet / RPC' : 'Payment Gateway', state: isWalletIssue ? 'failed' : 'done' },
        { label: 'Routing / Review', state: isAdminReject ? 'failed' : isWalletIssue ? 'pending' : 'failed' },
        { label: 'Settled', state: 'pending' },
      ],
    };
  }

  // pending / processing / stuck
  const isPayoutOrAdmin = String(row?.category || '').includes('payout') || String(row?.category || '').includes('withdraw');
  const isStuck = ageMin >= 15;
  const responsibleArea = isPayoutOrAdmin
    ? 'Admin Panel Approval'
    : isCrypto && !row?.onChainTxHash
    ? 'Wallet / MetaMask'
    : isCrypto
    ? 'Network / RPC Routing'
    : 'Website / Checkout Confirmation';

  return {
    stage: isStuck ? `Delayed (${ageMin}m) — Waiting on ${responsibleArea}` : `In Progress — ${responsibleArea}`,
    responsibleArea,
    severity: isStuck ? 'warning' : 'pending',
    plainReason: isPayoutOrAdmin
      ? 'Your withdrawal or payout is queued for Admin Panel approval before funds are released.'
      : isCrypto && !row?.onChainTxHash
      ? 'Waiting for your wallet (MetaMask / Nexora) to sign and broadcast the transfer.'
      : isCrypto
      ? 'Broadcast submitted—waiting for the NexVora RPC node to confirm the block.'
      : 'Waiting for payment confirmation from the store checkout or payment partner.',
    recommendedAction: isPayoutOrAdmin
      ? 'Admin can approve this immediately from Admin Panel -> Payouts or Transactions.'
      : isCrypto
      ? 'Verify MetaMask is on NexVora Network (Chain ID 74890) and that the RPC node is online.'
      : 'Refresh in a minute or message Support with this TxRef if payment was already deducted.',
    steps: [
      { label: 'Initiated', state: 'done' },
      { label: isCrypto ? 'Wallet / RPC' : 'Payment Check', state: isCrypto && !row?.onChainTxHash ? 'active' : 'done' },
      { label: isPayoutOrAdmin ? 'Admin Approval' : 'Network Routing', state: isPayoutOrAdmin || (isCrypto && row?.onChainTxHash) ? 'active' : 'pending' },
      { label: 'Settled', state: 'pending' },
    ],
  };
}

function enrichRow(row) {
  const bucket = classifyBucket(row);
  const receiptImageUrl =
    row?.receiptImageUrl ||
    row?.meta?.receiptImageUrl ||
    row?.meta?.productImage ||
    row?.meta?.photoUrl ||
    'https://nova-coin-d74c9.web.app/logo.png';
  return {
    ...row,
    bucket,
    isBonus: bucket === 'bonus',
    receiptImageUrl,
    sharePath: `/transactions?tx=${encodeURIComponent(row.txRef || row.id || '')}`,
    diagnostics: buildDiagnostics(row),
  };
}

function filterRows(rows, { search, category, currency, status, module: mod, bucket }) {
  return rows.filter((r) => {
    if (bucket && bucket !== 'all' && r.bucket !== bucket) return false;
    if (category && category !== 'all' && r.category !== category) return false;
    if (currency && currency !== 'all' && String(r.currency || '').toUpperCase() !== String(currency).toUpperCase()) return false;
    if (status && status !== 'all' && r.status !== status) return false;
    if (mod && mod !== 'all' && r.module !== mod) return false;
    if (search) {
      const q = String(search).trim().toLowerCase();
      const hay = [
        r.txRef,
        r.title,
        r.orderNumber,
        r.userEmail,
        r.sourceWallet,
        r.destinationWallet,
        r.paymentMethod,
        r.onChainTxHash,
        r.note,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

async function listAdminTransactions(req, res, next) {
  try {
    const { search = '', category = 'all', currency = 'all', status = 'all', module: mod = 'all', bucket = 'all', limit = 250 } = req.query;
    const cap = Math.min(500, Math.max(20, Number(limit) || 250));

    const [platformRows, novaRows, recentOrders] = await Promise.all([
      prisma.platformTransaction.findMany({ orderBy: { createdAt: 'desc' }, take: cap }),
      prisma.novaTransaction.findMany({ orderBy: { createdAt: 'desc' }, take: 120 }),
      prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 80 }),
    ]);

    const seenRefs = new Set();
    const combined = [];

    for (const p of platformRows) {
      const formatted = formatReceipt(p);
      seenRefs.add(formatted.txRef);
      combined.push(formatted);
    }

    for (const n of novaRows) {
      const nMeta = n.meta && typeof n.meta === 'object' ? n.meta : null;
      const parentRef = nMeta?.parentTxRef || null;
      const ref = n.txHash || `NOVA-${n.id}`;
      if (seenRefs.has(ref) || (parentRef && seenRefs.has(parentRef))) continue;
      seenRefs.add(ref);
      if (parentRef) seenRefs.add(parentRef);
      const rowObj = {
        id: n.id,
        txRef: ref,
        parentTxRef: parentRef,
        category: n.type || 'coin_transfer',
        module: 'nexvora',
        title: n.note || `NexVora ${n.type}`,
        amount: Number(n.amount || 0),
        currency: n.currency || 'NVX',
        secondaryAmount: n.usdValue ? Number(n.usdValue) : null,
        secondaryCurrency: n.usdValue ? 'USD' : null,
        status: n.status || 'completed',
        paymentMethod: 'nexora',
        walletType: 'nexora',
        sourceWallet: n.source || null,
        destinationWallet: n.destination || null,
        senderName: nMeta?.sender?.name || null,
        senderEmail: nMeta?.sender?.email || null,
        senderWallet: nMeta?.sender?.walletAddress || n.source || null,
        recipientName: nMeta?.recipient?.name || null,
        recipientEmail: nMeta?.recipient?.email || n.recipient || null,
        recipientWallet: nMeta?.recipient?.walletAddress || n.destination || null,
        isP2P: Boolean(nMeta?.isP2P || n.type === 'p2p_transfer'),
        isManualPayment: Boolean(nMeta?.isManualPayment || n.type === 'manual_payment'),
        orderId: null,
        orderNumber: null,
        userId: null,
        userEmail: n.accountEmail || null,
        riderId: null,
        vendorId: null,
        novaAccountId: n.accountId || null,
        onChainTxHash: n.txHash || null,
        note: n.note || null,
        meta: nMeta,
        timestamp: new Date(n.createdAt).toISOString(),
      };
      rowObj.popupEligible = isPopupEligibleReceipt(rowObj);
      combined.push(rowObj);
    }

    for (const o of recentOrders) {
      const ref = o.paymentRef || `ORD-${o.orderNumber}`;
      if (seenRefs.has(ref)) continue;
      seenRefs.add(ref);
      combined.push({
        id: o.id,
        txRef: ref,
        category: 'order_payment',
        module: 'customer',
        title: `Order ${o.orderNumber}`,
        amount: Number(o.total || 0),
        currency: 'PKR',
        secondaryAmount: o.paymentDetails?.paidNvx ? Number(o.paymentDetails.paidNvx) : null,
        secondaryCurrency: o.paymentDetails?.paidNvx ? 'NVX' : null,
        status: o.paymentStatus === 'paid' ? 'completed' : o.paymentStatus || 'pending',
        paymentMethod: o.paymentMethod,
        walletType: o.paymentMethod === 'metamask' ? 'metamask' : o.paymentMethod === 'nvx' ? 'nexora' : 'fiat',
        sourceWallet: o.guestEmail || o.guestName || 'Customer',
        destinationWallet: 'Merchant Store',
        orderId: o.id,
        orderNumber: o.orderNumber,
        userId: o.userId || null,
        userEmail: o.guestEmail || null,
        riderId: o.riderId || null,
        vendorId: null,
        novaAccountId: null,
        onChainTxHash: o.paymentRef || null,
        note: `Order ${o.orderNumber} (${o.orderStatus})`,
        timestamp: new Date(o.createdAt).toISOString(),
      });
    }

    combined.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    const enriched = combined.map(enrichRow);
    const filtered = filterRows(enriched, { search, category, currency, status, module: mod, bucket });

    res.json({
      total: filtered.length,
      counts: {
        main: enriched.filter((r) => r.bucket === 'main').length,
        bonus: enriched.filter((r) => r.bucket === 'bonus').length,
        pendingOrFailed: enriched.filter((r) => ['pending', 'failed', 'rejected', 'processing'].includes(String(r.status || '').toLowerCase())).length,
      },
      transactions: filtered.slice(0, cap),
    });
  } catch (err) {
    next(err);
  }
}

async function listMyTransactions(req, res, next) {
  try {
    const iden = await resolveOptionalIdentity(req);
    const { search = '', category = 'all', currency = 'all', status = 'all', bucket = 'all', orderNumber = '', txRef = '', popupOnly = '', limit = 150 } = req.query;
    // Detect both explicit ?popupOnly=1 AND legacy Nexvora modal polling (?limit=5 with no search/currency/category filters)
    const isLegacyModalPoll =
      String(req.query.limit || '') === '5' &&
      req.query.search === undefined &&
      req.query.currency === undefined &&
      req.query.category === undefined &&
      !String(orderNumber || '').trim() &&
      !String(txRef || '').trim();
    const onlyPopupEligible =
      String(popupOnly).toLowerCase() === '1' ||
      String(popupOnly).toLowerCase() === 'true' ||
      isLegacyModalPoll;

    const cleanOrderNo = String(orderNumber || '').trim();
    const cleanTxRef = String(txRef || '').trim();

    if (!iden.isAdmin && !iden.userId && !iden.email && !iden.riderId && !iden.vendorId && !cleanOrderNo && !cleanTxRef) {
      return res.json({ transactions: [], total: 0 });
    }

    const orClauses = [];
    if (iden.userId) orClauses.push({ userId: iden.userId });
    if (iden.email) orClauses.push({ userEmail: iden.email });
    if (iden.riderId) orClauses.push({ riderId: iden.riderId });
    if (iden.vendorId) orClauses.push({ vendorId: iden.vendorId });
    if (iden.novaAccountId) orClauses.push({ novaAccountId: iden.novaAccountId });
    if (cleanOrderNo) orClauses.push({ orderNumber: cleanOrderNo });
    if (cleanTxRef) orClauses.push({ txRef: cleanTxRef });

    const cap = Math.min(300, Math.max(20, Number(limit) || 150));
    const platformRows = await prisma.platformTransaction.findMany({
      where: orClauses.length ? { OR: orClauses } : undefined,
      orderBy: { createdAt: 'desc' },
      take: cap,
    });

    const seen = new Set();
    const list = [];
    for (const r of platformRows) {
      const f = formatReceipt(r);
      seen.add(f.txRef);
      if (f.parentTxRef) seen.add(f.parentTxRef);
      list.push(f);
    }

    if (iden.novaAccountId || iden.email) {
      const nRows = await prisma.novaTransaction.findMany({
        where: iden.novaAccountId ? { accountId: iden.novaAccountId } : { accountEmail: iden.email },
        orderBy: { createdAt: 'desc' },
        take: 100,
      });
      for (const n of nRows) {
        const nMeta = n.meta && typeof n.meta === 'object' ? n.meta : null;
        const parentRef = nMeta?.parentTxRef || null;
        const ref = n.txHash || `NOVA-${n.id}`;
        if (seen.has(ref) || (parentRef && seen.has(parentRef))) continue;
        seen.add(ref);
        if (parentRef) seen.add(parentRef);
        const rowObj = {
          id: n.id,
          txRef: ref,
          parentTxRef: parentRef,
          category: n.type || 'coin_transfer',
          module: 'nexvora',
          title: n.note || `NexVora ${n.type}`,
          amount: Number(n.amount || 0),
          currency: n.currency || 'NVX',
          secondaryAmount: n.usdValue ? Number(n.usdValue) : null,
          secondaryCurrency: n.usdValue ? 'USD' : null,
          status: n.status || 'completed',
          paymentMethod: 'nexora',
          walletType: 'nexora',
          sourceWallet: n.source || null,
          destinationWallet: n.destination || null,
          senderName: nMeta?.sender?.name || null,
          senderEmail: nMeta?.sender?.email || null,
          senderWallet: nMeta?.sender?.walletAddress || n.source || null,
          recipientName: nMeta?.recipient?.name || null,
          recipientEmail: nMeta?.recipient?.email || n.recipient || null,
          recipientWallet: nMeta?.recipient?.walletAddress || n.destination || null,
          isP2P: Boolean(nMeta?.isP2P || n.type === 'p2p_transfer'),
          isManualPayment: Boolean(nMeta?.isManualPayment || n.type === 'manual_payment'),
          orderId: null,
          orderNumber: null,
          userId: null,
          userEmail: n.accountEmail || null,
          riderId: null,
          vendorId: null,
          novaAccountId: n.accountId || null,
          onChainTxHash: n.txHash || null,
          note: n.note || null,
          meta: nMeta,
          timestamp: new Date(n.createdAt).toISOString(),
        };
        rowObj.popupEligible = isPopupEligibleReceipt(rowObj);
        list.push(rowObj);
      }
    }

    list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    const enriched = list.map(enrichRow);
    let filtered = filterRows(enriched, { search, category, currency, status, module: 'all', bucket });
    if (onlyPopupEligible) {
      filtered = filtered.filter((r) => r.popupEligible === true);
    }

    res.json({
      total: filtered.length,
      counts: {
        main: enriched.filter((r) => r.bucket === 'main').length,
        bonus: enriched.filter((r) => r.bucket === 'bonus').length,
        pendingOrFailed: enriched.filter((r) => ['pending', 'failed', 'rejected', 'processing'].includes(String(r.status || '').toLowerCase())).length,
      },
      transactions: filtered,
    });
  } catch (err) {
    next(err);
  }
}

async function getPublicReceipt(req, res, next) {
  try {
    const ref = String(req.params.txRef || '').trim();
    if (!ref) return res.status(400).json({ error: 'Transaction reference is required.' });

    const [pRow, nRow, oRow] = await Promise.all([
      prisma.platformTransaction.findFirst({ where: { OR: [{ txRef: ref }, { onChainTxHash: ref }, { orderNumber: ref }] } }).catch(() => null),
      prisma.novaTransaction.findFirst({ where: { txHash: ref } }).catch(() => null),
      prisma.order.findFirst({
        where: { OR: [{ orderNumber: ref.replace(/^ORD-/i, '') }, { paymentRef: ref }] },
        include: { items: { include: { product: { select: { name: true, imageUrl: true } } } } },
      }).catch(() => null),
    ]);

    let receipt = null;
    if (pRow) {
      receipt = formatReceipt(pRow);
      if (oRow?.items?.[0]?.product?.imageUrl) {
        receipt.receiptImageUrl = oRow.items[0].product.imageUrl;
      }
    } else if (nRow) {
      receipt = {
        id: nRow.id,
        txRef: nRow.txHash || `NOVA-${nRow.id}`,
        category: nRow.type || 'coin_transfer',
        module: 'nexvora',
        title: nRow.note || `NexVora ${nRow.type}`,
        amount: Number(nRow.amount || 0),
        currency: nRow.currency || 'NVX',
        status: nRow.status || 'completed',
        paymentMethod: 'nexora',
        sourceWallet: nRow.source || null,
        destinationWallet: nRow.destination || null,
        onChainTxHash: nRow.txHash || null,
        note: nRow.note || null,
        timestamp: new Date(nRow.createdAt).toISOString(),
      };
    } else if (oRow) {
      receipt = {
        id: oRow.id,
        txRef: oRow.paymentRef || `ORD-${oRow.orderNumber}`,
        category: 'order_payment',
        module: 'customer',
        title: `Order ${oRow.orderNumber}`,
        amount: Number(oRow.total || 0),
        currency: 'PKR',
        status: oRow.paymentStatus === 'paid' ? 'completed' : oRow.paymentStatus || 'pending',
        paymentMethod: oRow.paymentMethod,
        orderNumber: oRow.orderNumber,
        receiptImageUrl: oRow.items?.[0]?.product?.imageUrl || '',
        note: `Order ${oRow.orderNumber} (${oRow.orderStatus})`,
        timestamp: new Date(oRow.createdAt).toISOString(),
      };
    }

    if (!receipt) {
      return res.status(404).json({ error: 'We could not find a transaction receipt matching that link.' });
    }

    const enriched = enrichRow(receipt);
    res.json({ ok: true, receipt: enriched });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listAdminTransactions,
  listMyTransactions,
  getPublicReceipt,
};
