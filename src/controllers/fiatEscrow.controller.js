const crypto = require('crypto');
const prisma = require('../utils/db');
const { emitToAdmin, emitAll } = require('../realtime');
const { searchBankTemplates, BANK_TEMPLATES } = require('../data/bankTemplates');

const ORDER_TYPES = ['fiat_buy', 'fiat_sell', 'escrow_buy'];

function buildExplorerTxUrl(config, txHash) {
  const cleanHash = String(txHash || '').trim();
  if (!cleanHash || !/^0x[a-fA-F0-9]{64}$/.test(cleanHash)) return null;
  const base = String(config?.explorerUrl || 'https://explorer.nexvora.network').replace(/\/+$/, '');
  return `${base}/tx/${cleanHash}`;
}

async function getHubStore() {
  let cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
  if (!cfg) {
    cfg = await prisma.novaConfig.create({ data: { key: 'main' } });
  }
  const rpcCfg = cfg.rpcNodeConfig && typeof cfg.rpcNodeConfig === 'object' ? cfg.rpcNodeConfig : {};
  const hub = rpcCfg.__fiatPaymentHub && typeof rpcCfg.__fiatPaymentHub === 'object'
    ? rpcCfg.__fiatPaymentHub
    : {};

  const banks = Array.isArray(hub.banks) ? hub.banks : [];
  const escrowSettings = {
    enabled: true,
    contractAddress: '',
    recommendedMinNvx: 500,
    phase1Percent: 50,
    phase2Percent: 50,
    instructions:
      'For large orders, 100% of your NVX tokens are locked in the Two-Stage Escrow Smart Contract. Send 50% bank payment to release the first 50% of NVX, then send the remaining 50% to complete the trade.',
    ...(hub.escrowSettings || {}),
  };

  return { cfg, rpcCfg, hub, banks, escrowSettings };
}

async function saveHubStore(nextBanks, nextEscrowSettings = null) {
  const { cfg, rpcCfg, hub, banks, escrowSettings } = await getHubStore();
  const updatedHub = {
    ...hub,
    banks: nextBanks !== null ? nextBanks : banks,
    escrowSettings: nextEscrowSettings ? { ...escrowSettings, ...nextEscrowSettings } : escrowSettings,
    updatedAt: new Date().toISOString(),
  };

  await prisma.novaConfig.update({
    where: { key: 'main' },
    data: {
      rpcNodeConfig: {
        ...rpcCfg,
        __fiatPaymentHub: updatedHub,
      },
    },
  });

  return updatedHub;
}

function formatQrPayload(bank) {
  const lines = [
    `Bank: ${bank.bankName}`,
    bank.accountTitle ? `Title: ${bank.accountTitle}` : '',
    bank.accountNumber ? `Account: ${bank.accountNumber}` : '',
    bank.iban ? `IBAN: ${bank.iban}` : '',
    bank.branchCode ? `Branch: ${bank.branchCode}` : '',
    bank.raastId ? `Raast: ${bank.raastId}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

function serializeOrder(tx, config) {
  const meta = tx.meta && typeof tx.meta === 'object' ? tx.meta : {};
  return {
    id: tx.id,
    orderCode: meta.orderCode || tx.txHash || tx.id.slice(-8).toUpperCase(),
    accountId: tx.accountId,
    accountEmail: tx.accountEmail,
    accountName: tx.accountName,
    type: tx.type,
    direction: meta.direction || (tx.type === 'fiat_sell' ? 'sell' : 'buy'),
    orderMode: meta.orderMode || (tx.type === 'escrow_buy' ? 'two_stage_escrow' : 'standard'),
    nvxAmount: tx.amount,
    usdValue: tx.usdValue,
    pkrValue: Number(meta.pkrValue || 0),
    pricePerNvxUsd: Number(meta.pricePerNvxUsd || config?.coinValueUsd || 0.1),
    pricePerNvxPkr: Number(meta.pricePerNvxPkr || config?.coinValuePkr || 28),
    status: tx.status,
    statusLabel: meta.statusLabel || tx.status,
    destinationWallet: tx.destination || meta.destinationWallet || '',
    bankSnapshot: meta.bankSnapshot || null,
    sellerBankDetails: meta.sellerBankDetails || null,
    paymentTxId: meta.paymentTxId || '',
    receiptImage: meta.receiptImage || '',
    escrow: meta.escrow || null,
    txHash: tx.txHash || '',
    explorerTxUrl: buildExplorerTxUrl(config, tx.txHash),
    note: tx.note || '',
    timeline: Array.isArray(meta.timeline) ? meta.timeline : [],
    createdAt: tx.createdAt,
    updatedAt: tx.updatedAt,
  };
}

// ---------- Bank Templates & Public Checkout Bank List ----------

async function listBankTemplates(req, res) {
  const q = String(req.query.q || '');
  return res.json({
    ok: true,
    templates: searchBankTemplates(q),
    totalCatalog: BANK_TEMPLATES.length,
  });
}

async function listPublicBanks(req, res, next) {
  try {
    const { cfg, banks, escrowSettings } = await getHubStore();
    const activeBanks = banks
      .filter((b) => b.isEnabled !== false)
      .map((b) => ({
        ...b,
        qrPayload: formatQrPayload(b),
      }));

    return res.json({
      ok: true,
      banks: activeBanks,
      escrowSettings,
      pricing: {
        coinSymbol: cfg.coinSymbol || 'NVX',
        coinName: cfg.coinName || 'NexVora',
        coinValueUsd: Number(cfg.coinValueUsd || 0.1),
        coinValuePkr: Number(cfg.coinValuePkr || 28),
        tokenContractAddress: cfg.tokenContractAddress || '',
      },
    });
  } catch (err) {
    next(err);
  }
}

// ---------- Admin Bank & Payment Management ----------

async function adminListBanks(req, res, next) {
  try {
    const { banks, escrowSettings } = await getHubStore();
    return res.json({
      ok: true,
      banks: banks.map((b) => ({ ...b, qrPayload: formatQrPayload(b) })),
      escrowSettings,
    });
  } catch (err) {
    next(err);
  }
}

async function adminCreateBank(req, res, next) {
  try {
    const {
      templateSlug = 'custom',
      bankName,
      shortCode = '',
      category = 'bank',
      country = 'Pakistan',
      accountTitle,
      accountNumber,
      iban = '',
      branchCode = '',
      branchName = '',
      raastId = '',
      swiftBic = '',
      instructions = '',
      qrImageUrl = '',
      isEnabled = true,
    } = req.body || {};

    if (!String(bankName || '').trim()) {
      return res.status(400).json({ error: 'Bank or payment method name is required.' });
    }
    if (!String(accountTitle || '').trim() || !String(accountNumber || '').trim()) {
      return res.status(400).json({ error: 'Account Title and Account Number are required.' });
    }

    const { banks } = await getHubStore();
    const newBank = {
      id: `bank_${crypto.randomBytes(6).toString('hex')}`,
      templateSlug: String(templateSlug || 'custom').trim(),
      bankName: String(bankName).trim(),
      shortCode: String(shortCode || String(bankName).slice(0, 4)).trim().toUpperCase(),
      category: String(category || 'bank'),
      country: String(country || 'Pakistan'),
      accountTitle: String(accountTitle).trim(),
      accountNumber: String(accountNumber).trim(),
      iban: String(iban || '').trim(),
      branchCode: String(branchCode || '').trim(),
      branchName: String(branchName || '').trim(),
      raastId: String(raastId || '').trim(),
      swiftBic: String(swiftBic || '').trim(),
      instructions: String(instructions || '').trim(),
      qrImageUrl: String(qrImageUrl || '').trim(),
      isEnabled: Boolean(isEnabled),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const nextBanks = [newBank, ...banks];
    await saveHubStore(nextBanks);
    return res.status(201).json({
      ok: true,
      bank: { ...newBank, qrPayload: formatQrPayload(newBank) },
    });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateBank(req, res, next) {
  try {
    const { id } = req.params;
    const { banks } = await getHubStore();
    const idx = banks.findIndex((b) => b.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Bank account not found.' });

    const allowedFields = [
      'bankName',
      'shortCode',
      'category',
      'country',
      'accountTitle',
      'accountNumber',
      'iban',
      'branchCode',
      'branchName',
      'raastId',
      'swiftBic',
      'instructions',
      'qrImageUrl',
      'isEnabled',
    ];

    const updated = { ...banks[idx], updatedAt: new Date().toISOString() };
    for (const field of allowedFields) {
      if (req.body && req.body[field] !== undefined) {
        updated[field] = field === 'isEnabled' ? Boolean(req.body[field]) : String(req.body[field] ?? '').trim();
      }
    }

    const nextBanks = [...banks];
    nextBanks[idx] = updated;
    await saveHubStore(nextBanks);

    return res.json({
      ok: true,
      bank: { ...updated, qrPayload: formatQrPayload(updated) },
    });
  } catch (err) {
    next(err);
  }
}

async function adminDeleteBank(req, res, next) {
  try {
    const { id } = req.params;
    const { banks } = await getHubStore();
    const filtered = banks.filter((b) => b.id !== id);
    if (filtered.length === banks.length) return res.status(404).json({ error: 'Bank account not found.' });
    await saveHubStore(filtered);
    return res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateEscrowSettings(req, res, next) {
  try {
    const { enabled, contractAddress, recommendedMinNvx, instructions } = req.body || {};
    const patch = {};
    if (enabled !== undefined) patch.enabled = Boolean(enabled);
    if (contractAddress !== undefined) patch.contractAddress = String(contractAddress || '').trim();
    if (recommendedMinNvx !== undefined) patch.recommendedMinNvx = Math.max(10, Number(recommendedMinNvx) || 500);
    if (instructions !== undefined) patch.instructions = String(instructions || '').trim();

    const updatedHub = await saveHubStore(null, patch);
    return res.json({ ok: true, escrowSettings: updatedHub.escrowSettings });
  } catch (err) {
    next(err);
  }
}

// ---------- User Buy / Sell / Two-Stage Escrow Orders ----------

async function createOrder(req, res, next) {
  try {
    const {
      direction = 'buy',
      orderMode = 'standard',
      nvxAmount,
      bankId = '',
      destinationWallet = '',
      paymentTxId = '',
      receiptImage = '',
      sellerBankDetails = null,
      note = '',
    } = req.body || {};

    const cleanDir = direction === 'sell' ? 'sell' : 'buy';
    const cleanMode = cleanDir === 'buy' && orderMode === 'two_stage_escrow' ? 'two_stage_escrow' : 'standard';
    const qty = Number(nvxAmount);
    if (!Number.isFinite(qty) || qty <= 0) {
      return res.status(400).json({ error: 'Enter a valid NVX amount greater than 0.' });
    }

    const { cfg, banks, escrowSettings } = await getHubStore();
    const account = req.novaAccount;
    const priceUsd = Number(cfg.coinValueUsd || 0.1);
    const pricePkr = Number(cfg.coinValuePkr || 28);
    const usdValue = Number((qty * priceUsd).toFixed(2));
    const pkrValue = Number((qty * pricePkr).toFixed(2));

    let bankSnapshot = null;
    if (cleanDir === 'buy') {
      const selectedBank = banks.find((b) => b.id === bankId && b.isEnabled !== false) || banks.find((b) => b.isEnabled !== false);
      if (!selectedBank) {
        return res.status(400).json({ error: 'No active admin bank account is configured yet. Please contact support.' });
      }
      bankSnapshot = {
        id: selectedBank.id,
        bankName: selectedBank.bankName,
        accountTitle: selectedBank.accountTitle,
        accountNumber: selectedBank.accountNumber,
        iban: selectedBank.iban || '',
        branchCode: selectedBank.branchCode || '',
        raastId: selectedBank.raastId || '',
      };

      if (cleanMode === 'standard' && !String(paymentTxId || '').trim() && !String(receiptImage || '').trim()) {
        return res.status(400).json({
          error: 'Please upload your bank transfer receipt or enter the bank Transaction ID so admin can verify your payment.',
        });
      }
    } else {
      // Sell order: reserve NVX from user's balance immediately until admin sends bank payout or rejects
      if (account.balance < qty) {
        return res.status(400).json({ error: `Insufficient NVX balance. Available: ${account.balance.toFixed(4)} NVX.` });
      }
      if (!sellerBankDetails?.bankName || !sellerBankDetails?.accountNumber || !sellerBankDetails?.accountTitle) {
        return res.status(400).json({ error: 'Provide your Bank Name, Account Title, and Account Number / IBAN to receive fiat payout.' });
      }
      await prisma.novaAccount.update({
        where: { id: account.id },
        data: { balance: { decrement: qty } },
      });
    }

    const orderCode = `${cleanMode === 'two_stage_escrow' ? 'ESC' : cleanDir === 'sell' ? 'SELL' : 'BUY'}-${crypto
      .randomBytes(4)
      .toString('hex')
      .toUpperCase()}`;

    const nowIso = new Date().toISOString();
    const halfNvx = Number((qty / 2).toFixed(6));
    const remNvx = Number((qty - halfNvx).toFixed(6));
    const halfPkr = Number((pkrValue / 2).toFixed(2));
    const remPkr = Number((pkrValue - halfPkr).toFixed(2));

    const hasInitialProof = Boolean(String(paymentTxId || '').trim() || String(receiptImage || '').trim());

    let initialStatus = 'processing';
    let statusLabel = cleanDir === 'sell' ? 'Processing — Bank Payout Under Review' : 'Processing — Under Admin Review';
    let escrowMeta = null;

    if (cleanMode === 'two_stage_escrow') {
      initialStatus = hasInitialProof ? 'phase1_pending' : 'escrow_awaiting_lock';
      statusLabel = hasInitialProof
        ? 'Phase 1 (50%) Proof Submitted — Under Admin Review'
        : 'Two-Stage Escrow Requested — Waiting for Smart Contract Coin Lock';

      escrowMeta = {
        contractAddress: escrowSettings.contractAddress || '',
        totalNvx: qty,
        phase1Nvx: halfNvx,
        phase2Nvx: remNvx,
        phase1Pkr: halfPkr,
        phase2Pkr: remPkr,
        locked: false,
        lockTxHash: '',
        lockedAt: null,
        phase1ProofSubmitted: hasInitialProof,
        phase1PaymentTxId: String(paymentTxId || '').trim(),
        phase1ReceiptImage: String(receiptImage || '').trim(),
        phase1Released: false,
        phase1ReleaseTxHash: '',
        phase1ReleasedAt: null,
        phase2ProofSubmitted: false,
        phase2PaymentTxId: '',
        phase2ReceiptImage: '',
        phase2Released: false,
        phase2ReleaseTxHash: '',
        phase2ReleasedAt: null,
      };
    }

    const tx = await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: cleanMode === 'two_stage_escrow' ? 'escrow_buy' : cleanDir === 'sell' ? 'fiat_sell' : 'fiat_buy',
        amount: qty,
        currency: 'NVX',
        usdValue,
        status: initialStatus,
        source: cleanDir === 'buy' ? bankSnapshot?.bankName || 'Bank Transfer' : account.walletAddress,
        destination: String(destinationWallet || account.attachedWallet?.address || account.walletAddress).trim(),
        txHash: orderCode,
        note: String(note || `${cleanDir.toUpperCase()} ${qty} NVX (${cleanMode === 'two_stage_escrow' ? 'Two-Stage Escrow' : 'Direct Bank Transfer'})`),
        meta: {
          orderCode,
          direction: cleanDir,
          orderMode: cleanMode,
          pkrValue,
          pricePerNvxUsd: priceUsd,
          pricePerNvxPkr: pricePkr,
          statusLabel,
          destinationWallet: String(destinationWallet || account.attachedWallet?.address || account.walletAddress).trim(),
          bankSnapshot,
          sellerBankDetails: cleanDir === 'sell' ? sellerBankDetails : null,
          paymentTxId: String(paymentTxId || '').trim(),
          receiptImage: String(receiptImage || '').trim(),
          escrow: escrowMeta,
          timeline: [
            {
              at: nowIso,
              stage: initialStatus,
              label: statusLabel,
              actor: 'buyer',
            },
          ],
        },
      },
    });

    const serialized = serializeOrder(tx, cfg);

    // Notify admin in real time for Pending Approvals queue
    emitToAdmin('fiat-trade:new-order', serialized);
    emitToAdmin('nova:session-updated', { type: 'fiat_order_created', orderId: tx.id });

    // Create user-visible notification
    await prisma.novaNotification
      .create({
        data: {
          title: `Order ${orderCode} Received`,
          message:
            cleanMode === 'two_stage_escrow'
              ? `Your Two-Stage Escrow order for ${qty} NVX is created. Once coins are locked and your Phase 1 (50%) payment is verified, 50% of NVX will release automatically.`
              : `Your ${cleanDir} order for ${qty} NVX is Under Review. Coins are never finalized before manual payment verification.`,
          category: 'update',
          priority: 'normal',
          targetEmail: account.email,
          actionLabel: 'Track Order',
          actionUrl: '/trade',
        },
      })
      .catch(() => {});

    return res.status(201).json({
      ok: true,
      message: statusLabel,
      order: serialized,
    });
  } catch (err) {
    next(err);
  }
}

async function submitOrderProof(req, res, next) {
  try {
    const { id } = req.params;
    const { phase = 'phase1', paymentTxId = '', receiptImage = '' } = req.body || {};
    if (!String(paymentTxId).trim() && !String(receiptImage).trim()) {
      return res.status(400).json({ error: 'Provide either a bank Transaction ID or upload a payment receipt image.' });
    }

    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx || tx.accountId !== req.novaAccount.id) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    if (tx.status === 'approved' || tx.status === 'rejected') {
      return res.status(400).json({ error: `Order is already ${tx.status}.` });
    }

    const { cfg } = await getHubStore();
    const meta = tx.meta && typeof tx.meta === 'object' ? { ...tx.meta } : {};
    const timeline = Array.isArray(meta.timeline) ? [...meta.timeline] : [];
    const nowIso = new Date().toISOString();
    let nextStatus = tx.status;

    if (meta.orderMode === 'two_stage_escrow' && meta.escrow) {
      const escrow = { ...meta.escrow };
      if (phase === 'phase2') {
        if (!escrow.phase1Released) {
          return res.status(400).json({ error: 'Wait for Phase 1 (first 50%) to be verified and released before submitting Phase 2 proof.' });
        }
        escrow.phase2ProofSubmitted = true;
        escrow.phase2PaymentTxId = String(paymentTxId || '').trim();
        escrow.phase2ReceiptImage = String(receiptImage || '').trim();
        nextStatus = 'phase2_pending';
        meta.statusLabel = 'Phase 2 (Final 50%) Proof Submitted — Under Admin Review';
        timeline.push({ at: nowIso, stage: nextStatus, label: meta.statusLabel, actor: 'buyer' });
      } else {
        escrow.phase1ProofSubmitted = true;
        escrow.phase1PaymentTxId = String(paymentTxId || '').trim();
        escrow.phase1ReceiptImage = String(receiptImage || '').trim();
        nextStatus = 'phase1_pending';
        meta.statusLabel = 'Phase 1 (First 50%) Proof Submitted — Under Admin Review';
        timeline.push({ at: nowIso, stage: nextStatus, label: meta.statusLabel, actor: 'buyer' });
      }
      meta.escrow = escrow;
    } else {
      meta.paymentTxId = String(paymentTxId || meta.paymentTxId || '').trim();
      meta.receiptImage = String(receiptImage || meta.receiptImage || '').trim();
      nextStatus = 'processing';
      meta.statusLabel = 'Payment Proof Updated — Under Admin Review';
      timeline.push({ at: nowIso, stage: nextStatus, label: meta.statusLabel, actor: 'buyer' });
    }

    meta.timeline = timeline;
    const updated = await prisma.novaTransaction.update({
      where: { id: tx.id },
      data: { status: nextStatus, meta },
    });

    const serialized = serializeOrder(updated, cfg);
    emitToAdmin('fiat-trade:order-updated', serialized);
    return res.json({ ok: true, order: serialized });
  } catch (err) {
    next(err);
  }
}

async function listMyOrders(req, res, next) {
  try {
    const { cfg } = await getHubStore();
    const rows = await prisma.novaTransaction.findMany({
      where: {
        accountId: req.novaAccount.id,
        type: { in: ORDER_TYPES },
      },
      orderBy: { createdAt: 'desc' },
      take: 40,
    });
    return res.json({
      ok: true,
      orders: rows.map((r) => serializeOrder(r, cfg)),
    });
  } catch (err) {
    next(err);
  }
}

// ---------- Admin Pending Approvals & Two-Stage Escrow Controls ----------

async function adminListOrders(req, res, next) {
  try {
    const { cfg } = await getHubStore();
    const filter = String(req.query.status || 'all').toLowerCase();
    const where = { type: { in: ORDER_TYPES } };
    if (filter === 'pending') {
      where.status = {
        in: ['processing', 'pending', 'escrow_awaiting_lock', 'escrow_locked', 'phase1_pending', 'phase1_released', 'phase2_pending'],
      };
    }

    const rows = await prisma.novaTransaction.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    const orders = rows.map((r) => serializeOrder(r, cfg));
    const pendingCount = orders.filter((o) => !['approved', 'completed', 'rejected'].includes(o.status)).length;
    return res.json({ ok: true, orders, pendingCount });
  } catch (err) {
    next(err);
  }
}

async function adminLockEscrow(req, res, next) {
  try {
    const { id } = req.params;
    const { lockTxHash = '', note = '' } = req.body || {};
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx || tx.type !== 'escrow_buy') {
      return res.status(404).json({ error: 'Two-stage escrow order not found.' });
    }
    const { cfg } = await getHubStore();
    const meta = tx.meta && typeof tx.meta === 'object' ? { ...tx.meta } : {};
    const escrow = { ...(meta.escrow || {}) };
    if (escrow.locked) {
      return res.status(400).json({ error: 'Escrow coins are already locked for this order.' });
    }

    const nowIso = new Date().toISOString();
    escrow.locked = true;
    escrow.lockTxHash = String(lockTxHash || '').trim() || `LOCK-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    escrow.lockedAt = nowIso;

    const nextStatus = escrow.phase1ProofSubmitted ? 'phase1_pending' : 'escrow_locked';
    meta.escrow = escrow;
    meta.statusLabel = escrow.phase1ProofSubmitted
      ? `100% Coins Locked in Escrow — Verifying Phase 1 (50%) Payment`
      : `100% Coins (${tx.amount} NVX) Locked in Escrow — Ready for Phase 1 (50%) Payment`;
    meta.timeline = [
      ...(Array.isArray(meta.timeline) ? meta.timeline : []),
      { at: nowIso, stage: 'escrow_locked', label: meta.statusLabel, actor: 'admin', txHash: escrow.lockTxHash, note },
    ];

    const updated = await prisma.novaTransaction.update({
      where: { id: tx.id },
      data: { status: nextStatus, meta },
    });

    await prisma.novaNotification
      .create({
        data: {
          title: `Escrow Coins Locked (${tx.amount} NVX)`,
          message: `Admin locked ${tx.amount} NVX in Two-Stage Escrow for order ${meta.orderCode}. You can safely send the first 50% bank transfer now.`,
          category: 'update',
          priority: 'high',
          targetEmail: tx.accountEmail,
          actionLabel: 'View Escrow Order',
          actionUrl: '/trade',
        },
      })
      .catch(() => {});

    const serialized = serializeOrder(updated, cfg);
    emitAll('fiat-trade:order-updated', serialized);
    return res.json({ ok: true, order: serialized });
  } catch (err) {
    next(err);
  }
}

async function adminReleasePhase1(req, res, next) {
  try {
    const { id } = req.params;
    const { txHash = '', note = '' } = req.body || {};
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx || tx.type !== 'escrow_buy') {
      return res.status(404).json({ error: 'Two-stage escrow order not found.' });
    }
    const { cfg } = await getHubStore();
    const meta = tx.meta && typeof tx.meta === 'object' ? { ...tx.meta } : {};
    const escrow = { ...(meta.escrow || {}) };
    if (escrow.phase1Released) {
      return res.status(400).json({ error: 'Phase 1 (50%) has already been released.' });
    }

    const phase1Nvx = Number(escrow.phase1Nvx || tx.amount / 2);
    if (tx.accountId) {
      await prisma.novaAccount.update({
        where: { id: tx.accountId },
        data: { balance: { increment: phase1Nvx } },
      });
    }

    const nowIso = new Date().toISOString();
    escrow.locked = true;
    escrow.phase1Released = true;
    escrow.phase1ReleaseTxHash = String(txHash || '').trim() || `ESC-P1-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    escrow.phase1ReleasedAt = nowIso;

    meta.escrow = escrow;
    meta.statusLabel = `Phase 1 Approved — ${phase1Nvx} NVX (50%) Sent! Awaiting Final 50% Bank Payment`;
    meta.timeline = [
      ...(Array.isArray(meta.timeline) ? meta.timeline : []),
      { at: nowIso, stage: 'phase1_released', label: meta.statusLabel, actor: 'admin', txHash: escrow.phase1ReleaseTxHash, note },
    ];

    const updated = await prisma.novaTransaction.update({
      where: { id: tx.id },
      data: { status: 'phase1_released', meta, txHash: escrow.phase1ReleaseTxHash },
    });

    await prisma.novaNotification
      .create({
        data: {
          title: `Phase 1 Released: +${phase1Nvx} NVX Sent!`,
          message: `Your first 50% bank payment for order ${meta.orderCode} was verified and ${phase1Nvx} NVX has been credited. Send the remaining 50% to release the final ${escrow.phase2Nvx} NVX.`,
          category: 'reward',
          priority: 'high',
          targetEmail: tx.accountEmail,
          actionLabel: 'Complete Phase 2',
          actionUrl: '/trade',
        },
      })
      .catch(() => {});

    const serialized = serializeOrder(updated, cfg);
    emitAll('fiat-trade:order-updated', serialized);
    emitToAdmin('nova:session-updated', { type: 'escrow_phase1_released', orderId: tx.id });
    return res.json({ ok: true, order: serialized });
  } catch (err) {
    next(err);
  }
}

async function adminReleasePhase2(req, res, next) {
  try {
    const { id } = req.params;
    const { txHash = '', note = '' } = req.body || {};
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx || tx.type !== 'escrow_buy') {
      return res.status(404).json({ error: 'Two-stage escrow order not found.' });
    }
    const { cfg } = await getHubStore();
    const meta = tx.meta && typeof tx.meta === 'object' ? { ...tx.meta } : {};
    const escrow = { ...(meta.escrow || {}) };
    if (!escrow.phase1Released) {
      return res.status(400).json({ error: 'Release Phase 1 (first 50%) before releasing Phase 2.' });
    }
    if (escrow.phase2Released) {
      return res.status(400).json({ error: 'Phase 2 (final 50%) has already been released.' });
    }

    const phase2Nvx = Number(escrow.phase2Nvx || tx.amount / 2);
    if (tx.accountId) {
      await prisma.novaAccount.update({
        where: { id: tx.accountId },
        data: { balance: { increment: phase2Nvx } },
      });
    }

    const nowIso = new Date().toISOString();
    escrow.phase2Released = true;
    escrow.phase2ReleaseTxHash = String(txHash || '').trim() || `ESC-P2-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    escrow.phase2ReleasedAt = nowIso;

    meta.escrow = escrow;
    meta.statusLabel = `Approved & Completed — Final ${phase2Nvx} NVX (100% Total) Sent to Wallet`;
    meta.timeline = [
      ...(Array.isArray(meta.timeline) ? meta.timeline : []),
      { at: nowIso, stage: 'approved', label: meta.statusLabel, actor: 'admin', txHash: escrow.phase2ReleaseTxHash, note },
    ];

    const updated = await prisma.novaTransaction.update({
      where: { id: tx.id },
      data: { status: 'approved', meta, txHash: escrow.phase2ReleaseTxHash },
    });

    await prisma.novaNotification
      .create({
        data: {
          title: `Escrow Trade Completed: +${phase2Nvx} NVX Sent!`,
          message: `Final 50% bank payment for order ${meta.orderCode} was verified and the remaining ${phase2Nvx} NVX (${tx.amount} NVX total) has been delivered to your wallet.`,
          category: 'reward',
          priority: 'high',
          targetEmail: tx.accountEmail,
          actionLabel: 'Open Wallet',
          actionUrl: '/wallet',
        },
      })
      .catch(() => {});

    const serialized = serializeOrder(updated, cfg);
    emitAll('fiat-trade:order-updated', serialized);
    emitToAdmin('nova:session-updated', { type: 'escrow_phase2_released', orderId: tx.id });
    return res.json({ ok: true, order: serialized });
  } catch (err) {
    next(err);
  }
}

async function adminApproveOrder(req, res, next) {
  try {
    const { id } = req.params;
    const { txHash = '', note = '' } = req.body || {};
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx || !ORDER_TYPES.includes(tx.type)) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    if (tx.status === 'approved' || tx.status === 'completed') {
      return res.status(400).json({ error: 'This order is already approved.' });
    }
    if (tx.status === 'rejected') {
      return res.status(400).json({ error: 'Rejected orders cannot be approved.' });
    }

    const { cfg } = await getHubStore();
    const meta = tx.meta && typeof tx.meta === 'object' ? { ...tx.meta } : {};
    const nowIso = new Date().toISOString();
    const finalHash = String(txHash || '').trim() || tx.txHash || `APR-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;

    if (tx.type === 'fiat_buy' && tx.accountId) {
      await prisma.novaAccount.update({
        where: { id: tx.accountId },
        data: { balance: { increment: tx.amount } },
      });
    } else if (tx.type === 'escrow_buy' && tx.accountId) {
      const escrow = { ...(meta.escrow || {}) };
      const remainingToCredit = escrow.phase1Released ? Number(escrow.phase2Nvx || tx.amount / 2) : tx.amount;
      await prisma.novaAccount.update({
        where: { id: tx.accountId },
        data: { balance: { increment: remainingToCredit } },
      });
      escrow.locked = true;
      escrow.phase1Released = true;
      escrow.phase2Released = true;
      escrow.phase2ReleaseTxHash = finalHash;
      escrow.phase2ReleasedAt = nowIso;
      meta.escrow = escrow;
    }

    meta.statusLabel =
      tx.type === 'fiat_sell'
        ? `Approved — Bank Payout Sent for ${tx.amount} NVX`
        : `Approved — ${tx.amount} NVX Sent to Buyer Wallet`;
    meta.timeline = [
      ...(Array.isArray(meta.timeline) ? meta.timeline : []),
      { at: nowIso, stage: 'approved', label: meta.statusLabel, actor: 'admin', txHash: finalHash, note },
    ];

    const updated = await prisma.novaTransaction.update({
      where: { id: tx.id },
      data: {
        status: 'approved',
        txHash: finalHash,
        note: note ? `${tx.note || ''} · ${note}`.trim() : tx.note,
        meta,
      },
    });

    await prisma.novaNotification
      .create({
        data: {
          title: tx.type === 'fiat_sell' ? `Sell Payout Sent (${meta.orderCode})` : `Buy Order Approved: +${tx.amount} NVX!`,
          message:
            tx.type === 'fiat_sell'
              ? `Your bank payout for ${tx.amount} NVX (PKR ${meta.pkrValue}) has been approved and sent.`
              : `Your bank payment was verified! ${tx.amount} NVX has been sent to your wallet.`,
          category: 'reward',
          priority: 'high',
          targetEmail: tx.accountEmail,
          actionLabel: 'View Wallet',
          actionUrl: '/wallet',
        },
      })
      .catch(() => {});

    const serialized = serializeOrder(updated, cfg);
    emitAll('fiat-trade:order-updated', serialized);
    emitToAdmin('nova:session-updated', { type: 'fiat_order_approved', orderId: tx.id });
    return res.json({ ok: true, order: serialized });
  } catch (err) {
    next(err);
  }
}

async function adminRejectOrder(req, res, next) {
  try {
    const { id } = req.params;
    const { reason = 'Payment could not be verified.' } = req.body || {};
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx || !ORDER_TYPES.includes(tx.type)) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    if (tx.status === 'approved' || tx.status === 'rejected') {
      return res.status(400).json({ error: `Order is already ${tx.status}.` });
    }

    // Refund reserved NVX back to seller if a Sell order is rejected
    if (tx.type === 'fiat_sell' && tx.accountId) {
      await prisma.novaAccount.update({
        where: { id: tx.accountId },
        data: { balance: { increment: tx.amount } },
      });
    }

    const { cfg } = await getHubStore();
    const meta = tx.meta && typeof tx.meta === 'object' ? { ...tx.meta } : {};
    const nowIso = new Date().toISOString();
    meta.statusLabel = `Rejected — ${reason}`;
    meta.rejectionReason = String(reason);
    meta.timeline = [
      ...(Array.isArray(meta.timeline) ? meta.timeline : []),
      { at: nowIso, stage: 'rejected', label: meta.statusLabel, actor: 'admin' },
    ];

    const updated = await prisma.novaTransaction.update({
      where: { id: tx.id },
      data: { status: 'rejected', meta },
    });

    await prisma.novaNotification
      .create({
        data: {
          title: `Order ${meta.orderCode} Rejected`,
          message: `Reason: ${reason}${tx.type === 'fiat_sell' ? ' Your NVX has been refunded to your wallet.' : ''}`,
          category: 'update',
          priority: 'high',
          targetEmail: tx.accountEmail,
          actionLabel: 'Check Trade Desk',
          actionUrl: '/trade',
        },
      })
      .catch(() => {});

    const serialized = serializeOrder(updated, cfg);
    emitAll('fiat-trade:order-updated', serialized);
    emitToAdmin('nova:session-updated', { type: 'fiat_order_rejected', orderId: tx.id });
    return res.json({ ok: true, order: serialized });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listBankTemplates,
  listPublicBanks,
  adminListBanks,
  adminCreateBank,
  adminUpdateBank,
  adminDeleteBank,
  adminUpdateEscrowSettings,
  createOrder,
  submitOrderProof,
  listMyOrders,
  adminListOrders,
  adminLockEscrow,
  adminReleasePhase1,
  adminReleasePhase2,
  adminApproveOrder,
  adminRejectOrder,
};
