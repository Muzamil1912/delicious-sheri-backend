const crypto = require('crypto');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { recordAndBroadcastTransaction, generateTxRef } = require('./transactionBus');
const { creditRiderShare } = require('./commissionSplit');
const { emitToAdmin, emitToPartner, emitToOrderWatchers, emitToNovaAccount } = require('../realtime');

const MERCHANT_EMAIL = 'merchant@nexvora.system';

async function ensureMerchantVaultAccount(txOrPrisma, config) {
  const db = txOrPrisma || prisma;
  const targetWallet = (config?.merchantNexoraWallet || 'NVX-MERCHANT-VAULT').trim();
  let merchant = await db.novaAccount.findUnique({ where: { email: MERCHANT_EMAIL } }).catch(() => null);
  if (!merchant) {
    merchant = await db.novaAccount.findFirst({ where: { walletAddress: targetWallet } }).catch(() => null);
  }
  if (!merchant) {
    merchant = await db.novaAccount.create({
      data: {
        email: MERCHANT_EMAIL,
        name: 'Platform Merchant Vault',
        walletAddress: targetWallet,
        referralCode: `MRCH-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        balance: 0,
        isWalletActive: true,
        onboardingCompletedVersion: 99,
      },
    });
  }
  return merchant;
}

async function ensureVendorNovaAccount(txOrPrisma, vendor) {
  const db = txOrPrisma || prisma;
  const preferredAddr = vendor.nexoraWalletAddress ? String(vendor.nexoraWalletAddress).trim() : '';
  const partnerEmail = vendor.partnerEmail
    ? String(vendor.partnerEmail).trim().toLowerCase()
    : `vendor-${vendor.id}@partner.nexvora.system`;

  if (preferredAddr) {
    const byWallet = await db.novaAccount.findFirst({ where: { walletAddress: preferredAddr } }).catch(() => null);
    if (byWallet) return byWallet;
  }

  let acc = await db.novaAccount.findUnique({ where: { email: partnerEmail } }).catch(() => null);
  if (!acc) {
    const walletAddress = preferredAddr || `NVX-VND-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
    acc = await db.novaAccount.create({
      data: {
        email: partnerEmail,
        name: vendor.name || 'Partner Vendor',
        walletAddress,
        referralCode: `VND-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        balance: 0,
        isWalletActive: true,
        attachedWallet: vendor.metamaskWalletAddress
          ? { type: 'MetaMask', address: vendor.metamaskWalletAddress, network: 'NexVora Network' }
          : null,
        onboardingCompletedVersion: 99,
      },
    });
    if (!vendor.nexoraWalletAddress) {
      await db.vendor.update({
        where: { id: vendor.id },
        data: { nexoraWalletAddress: walletAddress },
      }).catch(() => {});
    }
  }
  return acc;
}

/**
 * Routes a customer's coin payment (Nexora native OR MetaMask Web3) to the
 * designated Merchant Wallet during checkout.
 */
async function routeCustomerCoinPaymentToMerchant({
  tx,
  customerAccount,
  merchantVault: preloadedMerchantVault,
  orderNumber,
  totalPkr,
  requiredNvx,
  walletType = 'nexora',
  externalWalletAddress,
  onChainTxHash,
  config,
}) {
  const db = tx || prisma;
  const coinValueUsd = Math.max(0.0001, Number(config?.coinValueUsd) || 0.1);
  const merchantVault = preloadedMerchantVault || (await ensureMerchantVaultAccount(db, config));
  const merchantDest =
    walletType === 'metamask' && config?.merchantMetamaskWallet
      ? config.merchantMetamaskWallet
      : config?.merchantNexoraWallet || merchantVault.walletAddress;

  const txHash = onChainTxHash
    ? String(onChainTxHash).trim()
    : generateTxRef(walletType === 'metamask' ? 'MM-ORD' : 'NVX-ORD');

  if (walletType === 'metamask') {
    if (!externalWalletAddress || !/^0x[a-fA-F0-9]{40}$/.test(String(externalWalletAddress).trim())) {
      throw Object.assign(
        new Error('Valid MetaMask wallet address (0x...) is required for MetaMask payment.'),
        { status: 400 }
      );
    }
    // Credit merchant vault ledger mirror for consolidated accounting
    await db.novaAccount.update({
      where: { id: merchantVault.id },
      data: { balance: { increment: requiredNvx } },
    });
    await db.novaTransaction.create({
      data: {
        accountId: customerAccount?.id || merchantVault.id,
        accountEmail: customerAccount?.email || MERCHANT_EMAIL,
        accountName: customerAccount?.name || externalWalletAddress,
        type: 'store_spend',
        amount: requiredNvx,
        currency: 'NVX',
        usdValue: requiredNvx * coinValueUsd,
        status: 'completed',
        source: String(externalWalletAddress).trim(),
        destination: merchantDest,
        txHash,
        note: `MetaMask payment for ${orderNumber} (${requiredNvx} NVX / Rs ${totalPkr.toLocaleString()}) routed to Merchant Wallet`,
      },
    });
    return {
      txHash,
      walletType: 'metamask',
      sourceWallet: String(externalWalletAddress).trim(),
      destinationWallet: merchantDest,
      merchantVaultId: merchantVault.id,
    };
  }

  // Default: Nexora native wallet deduction -> Merchant Vault credit
  if (!customerAccount) {
    throw Object.assign(
      new Error('No Nexora / NexVora wallet found for your email. Sign in or pay with MetaMask / PKR instead.'),
      { status: 400 }
    );
  }
  const debited = await db.novaAccount.updateMany({
    where: { id: customerAccount.id, balance: { gte: requiredNvx } },
    data: { balance: { decrement: requiredNvx } },
  });
  if (!debited || debited.count === 0) {
    throw Object.assign(
      new Error(`Insufficient NVX balance (need ${requiredNvx.toFixed(4)} NVX, you have ${Number(customerAccount.balance || 0).toFixed(4)} NVX). Choose MetaMask or PKR payment instead.`),
      { status: 400 }
    );
  }
  await db.novaAccount.update({
    where: { id: merchantVault.id },
    data: { balance: { increment: requiredNvx } },
  });

  await db.novaTransaction.create({
    data: {
      accountId: customerAccount.id,
      accountEmail: customerAccount.email,
      accountName: customerAccount.name,
      type: 'store_spend',
      amount: requiredNvx,
      currency: 'NVX',
      usdValue: requiredNvx * coinValueUsd,
      status: 'completed',
      source: customerAccount.walletAddress,
      destination: merchantDest,
      txHash,
      note: `Nexora Wallet paid ${requiredNvx} NVX (Rs ${totalPkr.toLocaleString()}) -> Merchant ${merchantDest}`,
    },
  });

  return {
    txHash,
    walletType: 'nexora',
    sourceWallet: customerAccount.walletAddress,
    destinationWallet: merchantDest,
    merchantVaultId: merchantVault.id,
  };
}

/**
 * Idempotently settles all third-party vendor crypto payouts & rider share once
 * an order's delivery is confirmed. Supports both Nexora Wallet and MetaMask.
 */
async function settleOrderDeliveryAndVendorCryptoPayouts(orderId, actor = 'system') {
  const cleanOrderId = asId(orderId);
  const order = await prisma.order.findUnique({
    where: { id: cleanOrderId },
    include: {
      items: { include: { product: { include: { vendor: true } } } },
      thirdPartyOrders: { include: { vendor: true } },
    },
  });
  if (!order) return { receipts: [] };

  const receipts = [];
  const config = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
  const coinValuePkr = Math.max(0.01, Number(config?.coinValuePkr) || 28);
  const coinValueUsd = Math.max(0.0001, Number(config?.coinValueUsd) || 0.1);
  const merchantVault = await ensureMerchantVaultAccount(prisma, config);

  // Ensure ThirdPartyOrder rows exist for all third-party vendor items
  let tpOrders = order.thirdPartyOrders || [];
  if (tpOrders.length === 0) {
    const vendorItemsMap = new Map();
    for (const item of order.items || []) {
      const vId = item.product?.vendorId;
      if (!vId) continue;
      if (!vendorItemsMap.has(vId)) vendorItemsMap.set(vId, []);
      vendorItemsMap.get(vId).push(item);
    }
    for (const [vendorId, vItems] of vendorItemsMap.entries()) {
      let costTotal = 0;
      let marginTotal = 0;
      for (const it of vItems) {
        const unitCost = it.product?.costPrice != null ? Number(it.product.costPrice) : Number((it.price * 0.85).toFixed(2));
        const unitMargin = it.product?.marginAmount != null ? Number(it.product.marginAmount) : Math.max(0, Number((it.price - unitCost).toFixed(2)));
        costTotal += unitCost * it.quantity;
        marginTotal += unitMargin * it.quantity;
      }
      const createdTp = await prisma.thirdPartyOrder.create({
        data: { orderId: order.id, vendorId: asId(vendorId), costTotal, marginTotal },
        include: { vendor: true },
      });
      tpOrders.push(createdTp);
    }
  }

  for (const tp of tpOrders) {
    if (tp.coinPayoutStatus === 'completed') continue;
    const vendor = tp.vendor;
    if (!vendor) continue;

    // Calculate vendor cost in PKR then convert to NVX coins
    let pkrOwed = Number(tp.costTotal || 0);
    if (pkrOwed <= 0) {
      pkrOwed = (order.items || [])
        .filter((it) => it.product?.vendorId === vendor.id)
        .reduce((sum, it) => sum + Number(it.product?.costPrice || it.price * 0.85) * it.quantity, 0);
    }
    const vendorNvx = Number((pkrOwed / coinValuePkr).toFixed(4));
    if (vendorNvx <= 0) continue;

    const walletType =
      vendor.preferredWalletType === 'metamask' || (!vendor.preferredWalletType && vendor.metamaskWalletAddress)
        ? 'metamask'
        : 'nexora';

    let targetAddress = '';
    let vendorNovaAccount = null;
    const payoutTxHash = generateTxRef(walletType === 'metamask' ? 'VND-MM' : 'VND-NVX');

    if (walletType === 'metamask' && vendor.metamaskWalletAddress) {
      targetAddress = vendor.metamaskWalletAddress.trim();
      vendorNovaAccount = await prisma.novaAccount.findFirst({
        where: {
          OR: [
            ...(vendor.partnerEmail ? [{ email: vendor.partnerEmail.toLowerCase() }] : []),
            ...(vendor.nexoraWalletAddress ? [{ walletAddress: vendor.nexoraWalletAddress }] : []),
          ],
        },
      }).catch(() => null);
    } else {
      vendorNovaAccount = await ensureVendorNovaAccount(prisma, vendor);
      targetAddress = vendorNovaAccount.walletAddress;
    }

    // Transfer NVX from Merchant Vault (if funded) and credit Vendor ledger / record transaction
    if (merchantVault.balance >= vendorNvx) {
      await prisma.novaAccount.update({
        where: { id: merchantVault.id },
        data: { balance: { decrement: vendorNvx } },
      });
    }
    if (vendorNovaAccount) {
      await prisma.novaAccount.update({
        where: { id: vendorNovaAccount.id },
        data: { balance: { increment: vendorNvx } },
      });
      emitToNovaAccount(vendorNovaAccount.id, 'nova:balance-updated', {
        balance: Number(vendorNovaAccount.balance || 0) + vendorNvx,
      });
    }

    await prisma.vendor.update({
      where: { id: vendor.id },
      data: {
        nvxTotalEarned: { increment: vendorNvx },
      },
    }).catch(() => {});

    await prisma.novaTransaction.create({
      data: {
        accountId: vendorNovaAccount?.id || null,
        accountEmail: vendor.partnerEmail || vendorNovaAccount?.email || `vendor-${vendor.id}@partner.nexvora.system`,
        accountName: vendor.name,
        type: 'vendor_payout',
        amount: vendorNvx,
        currency: 'NVX',
        usdValue: vendorNvx * coinValueUsd,
        status: 'completed',
        source: config?.merchantNexoraWallet || merchantVault.walletAddress,
        destination: targetAddress,
        txHash: payoutTxHash,
        note: `Auto vendor payout on delivery of ${order.orderNumber} (${walletType.toUpperCase()} wallet)`,
      },
    });

    await prisma.thirdPartyOrder.update({
      where: { id: tp.id },
      data: {
        dispatchStatus: 'delivered',
        splitStatus: 'completed',
        coinAmountOwed: vendorNvx,
        coinPayoutStatus: 'completed',
        coinPayoutWalletType: walletType,
        coinPayoutWalletAddress: targetAddress,
        coinPayoutTxHash: payoutTxHash,
        coinPaidAt: new Date(),
      },
    });

    const vendorReceipt = await recordAndBroadcastTransaction(
      {
        txRef: payoutTxHash,
        category: 'vendor_payout',
        module: 'partner',
        title: `Vendor Crypto Payout (${vendor.name})`,
        amount: vendorNvx,
        currency: 'NVX',
        secondaryAmount: pkrOwed,
        secondaryCurrency: 'PKR',
        status: 'completed',
        paymentMethod: walletType,
        walletType,
        sourceWallet: config?.merchantNexoraWallet || merchantVault.walletAddress,
        destinationWallet: targetAddress,
        orderId: order.id,
        orderNumber: order.orderNumber,
        vendorId: vendor.id,
        userEmail: vendor.partnerEmail || undefined,
        novaAccountId: vendorNovaAccount?.id || undefined,
        onChainTxHash: payoutTxHash,
        note: `Delivery confirmed (${actor}) — automatically transferred ${vendorNvx} NVX to ${vendor.name} (${walletType})`,
        meta: { automated: true, popupEligible: false, suppressPopup: true },
      },
      {
        admin: false,
        broadcastPopup: false,
        orderNumber: order.orderNumber,
        vendorIds: [vendor.id],
        emails: [vendor.partnerEmail].filter(Boolean),
        novaAccountIds: [vendorNovaAccount?.id].filter(Boolean),
      }
    );
    receipts.push(vendorReceipt);
    emitToPartner(vendor.id, 'partner:payout-completed', { orderNumber: order.orderNumber, receipt: vendorReceipt });
  }

  // Also ensure Rider share is credited + broadcast receipt if a rider fulfilled it
  if (order.riderId) {
    try {
      const entry = await creditRiderShare(order.id, order.riderId);
      if (entry && entry.riderShare > 0) {
        const riderReceipt = await recordAndBroadcastTransaction(
          {
            txRef: `RDR-PAY-${order.orderNumber}`,
            category: 'rider_payout',
            module: 'rider',
            title: `Rider Delivery Payout (${order.orderNumber})`,
            amount: Number(entry.riderShare),
            currency: 'PKR',
            secondaryAmount: Number((entry.riderShare / coinValuePkr).toFixed(4)),
            secondaryCurrency: 'NVX',
            status: 'completed',
            paymentMethod: 'wallet_credit',
            walletType: 'store_wallet',
            sourceWallet: 'Platform Escrow',
            destinationWallet: `Rider Wallet (${order.riderId})`,
            orderId: order.id,
            orderNumber: order.orderNumber,
            riderId: order.riderId,
            note: `Delivery confirmed for ${order.orderNumber} — delivery fee credited to rider wallet`,
            meta: { automated: true, popupEligible: false, suppressPopup: true },
          },
          { admin: false, broadcastPopup: false, riderIds: [order.riderId], orderNumber: order.orderNumber }
        );
        receipts.push(riderReceipt);
      }
    } catch {
      // ignore if rider wallet already credited
    }
  }

  // Record customer delivery confirmation transaction snapshot & notify watchers
  emitToOrderWatchers(order.orderNumber, 'order:settlement-completed', {
    orderNumber: order.orderNumber,
    vendorPayoutCount: receipts.length,
    receipts,
  });
  emitToAdmin('order:settlement-completed', { orderNumber: order.orderNumber, receipts });

  return { receipts };
}

module.exports = {
  MERCHANT_EMAIL,
  ensureMerchantVaultAccount,
  ensureVendorNovaAccount,
  routeCustomerCoinPaymentToMerchant,
  settleOrderDeliveryAndVendorCryptoPayouts,
};
