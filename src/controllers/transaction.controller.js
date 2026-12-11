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

function filterRows(rows, { search, category, currency, status, module: mod }) {
  return rows.filter((r) => {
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
    const { search = '', category = 'all', currency = 'all', status = 'all', module: mod = 'all', limit = 250 } = req.query;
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
    const filtered = filterRows(combined, { search, category, currency, status, module: mod });

    res.json({
      total: filtered.length,
      transactions: filtered.slice(0, cap),
    });
  } catch (err) {
    next(err);
  }
}

async function listMyTransactions(req, res, next) {
  try {
    const iden = await resolveOptionalIdentity(req);
    const { search = '', category = 'all', currency = 'all', status = 'all', orderNumber = '', txRef = '', popupOnly = '', limit = 150 } = req.query;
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
    let filtered = filterRows(list, { search, category, currency, status, module: 'all' });
    if (onlyPopupEligible) {
      filtered = filtered.filter((r) => r.popupEligible === true);
    }

    res.json({ total: filtered.length, transactions: filtered });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listAdminTransactions,
  listMyTransactions,
};
