const crypto = require('crypto');
const { ethers } = require('ethers');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { creditWallet } = require('../utils/wallet');
const { emitToAdmin, emitToNovaAccount, emitAll } = require('../realtime');
const { recordAndBroadcastTransaction } = require('../services/transactionBus');
const { automateHardwareOrMiningPurchase } = require('../services/agentAutomation');
const { buildCoinMetadataPayload, NEXVORA_NETWORK_DEFAULTS } = require('../config/novaCoinDefaults');
const {
  broadcastNvxOnChainWithdrawal,
  getTreasuryPayoutStatus,
  getLivePayoutDiagnostics,
  isRealEvmTxHash,
  resolveMainnetPayoutConfig,
} = require('../services/nvxOnChainPayout');

const DEFAULT_BOOST_PACKAGES = [
  { id: 'boost-1', name: 'Turbo x2', multiplier: 2, durationDays: 1, price: 5, currency: 'NVX' },
  { id: 'boost-2', name: 'Hyper x5', multiplier: 5, durationDays: 3, price: 20, currency: 'NVX' },
  { id: 'boost-3', name: 'Omega x10', multiplier: 10, durationDays: 7, price: 50, currency: 'NVX' },
];

const DEFAULT_EXTERNAL_WALLETS = [
  { id: 'ext-metamask', name: 'MetaMask', network: 'NexVora Network / EVM', icon: 'Wallet', isActive: true },
  { id: 'ext-trust', name: 'Trust Wallet', network: 'NexVora Network / EVM', icon: 'Shield', isActive: true },
];

const DEFAULT_AD_NETWORKS = [
  { id: 'google-adsense', name: 'Google AdSense', key: 'google', enabled: true, customUrl: '', defaultScript: '', notes: 'Google AdSense (<ins class="adsbygoogle"> + client script)' },
  { id: 'adsterra', name: 'Adsterra', key: 'adsterra', enabled: true, customUrl: '', defaultScript: '', notes: 'Adsterra (atOptions banner, native, social bar, or direct link)' },
  { id: 'custom', name: 'Custom Network', key: 'custom', enabled: true, customUrl: '', defaultScript: '', notes: 'Custom third-party script, iframe embed, banner, or sponsor URL' },
];

function withLegacyId(row) {
  if (!row) return row;
  return { ...row, _id: row.id };
}

async function getOrCreateNovaConfig() {
  let config = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
  if (!config) {
    config = await prisma.novaConfig.create({
      data: {
        key: 'main',
        coinName: 'Nexvora',
        coinSymbol: 'NVX',
        coinValueUsd: 0.10,
        coinValuePkr: 28.0,
        miningRatePerMin: 0.002,
        adBoostMultiplier: 2.5,
        singleAdTierMultiplier: 1.5,
        dualAdTierMultiplier: 3.0,
        onboardingVersion: 1,
        adCostPerMinuteUsd: 0.015,
        adUserSharePercent: 60,
        estimatedSessionMinutes: 60,
        maxBackgroundHours: 24,
        basicMiningEnabled: true,
        adMiningEnabled: true,
        minWithdrawal: 50,
        withdrawFee: 0,
        externalWallets: DEFAULT_EXTERNAL_WALLETS,
        boostPackages: DEFAULT_BOOST_PACKAGES,
      },
    });

    // Seed starter hardware & third-party ad placements once on first boot
    const prodCount = await prisma.novaHardwareProduct.count();
    if (prodCount === 0) {
      await prisma.novaHardwareProduct.createMany({
        data: [
          {
            name: 'Antminer S19 Pro',
            description: 'High-efficiency ASIC miner for maximum NVX extraction.',
            price: 250,
            hashrate: '110 TH/s',
            hashrateVal: 110,
            icon: 'Cpu',
            color: 'text-premium-neon',
            isActive: true,
          },
          {
            name: 'NVIDIA RTX 4090 Cluster',
            description: 'Distributed GPU grid for parallel protocol synchronization.',
            price: 150,
            hashrate: '45 TH/s',
            hashrateVal: 45,
            icon: 'Zap',
            color: 'text-premium-purple',
            isActive: true,
          },
          {
            name: 'Quantum Thermal Unit',
            description: 'Cooling module that boosts node stability and mining rate.',
            price: 75,
            hashrate: '15 TH/s',
            hashrateVal: 15,
            icon: 'Thermometer',
            color: 'text-premium-gold',
            isActive: true,
          },
        ],
      });
    }

    const adCount = await prisma.novaAd.count();
    if (adCount === 0) {
      await prisma.novaAd.createMany({
        data: [
          {
            title: 'Delicious Sheri Artisanal Mithai & Cakes',
            network: 'Partner Spotlight',
            code: 'Order fresh mithai, gift hampers & cakes — pay or redeem rewards seamlessly.',
            targetUrl: 'https://delicious-sheri.web.app/shop',
            displayPages: ['Dashboard', 'Mining', 'Wallet', 'StoreMining'],
            position: 'top',
            cpmRateUsd: 3.0,
            costPerMinUsd: 0.015,
            isActive: true,
          },
          {
            title: 'Cloud Hashrate Partner Network',
            network: 'Third-Party Ad Network',
            code: 'Ad-supported mining active: sponsor revenue is shared directly with your NVX wallet.',
            targetUrl: 'https://nova-coin-d74c9.web.app/mining',
            displayPages: ['Mining', 'StoreMining', 'Dashboard'],
            position: 'floating',
            cpmRateUsd: 2.5,
            costPerMinUsd: 0.015,
            isActive: true,
          },
        ],
      });
    }
  }
  return config;
}

function formatPublicConfig(config) {
  const miningRate = Number(config.miningRatePerMin) || 0.002;
  const singleAdTierMultiplier = Number(config.singleAdTierMultiplier) || 1.5;
  const dualAdTierMultiplier = Number(config.dualAdTierMultiplier) || 3.0;
  const adBoostMultiplier = Number(config.adBoostMultiplier) || dualAdTierMultiplier;
  const maxMiningMultiplier = Number(config.maxMiningMultiplier) > 0 ? Number(config.maxMiningMultiplier) : 3.0;
  const maxMiningRatePerMin = config.maxMiningRatePerMin !== undefined && config.maxMiningRatePerMin !== null
    ? Number(config.maxMiningRatePerMin)
    : 0.015;
  const adShareSpeedWeight = Math.min(100, Math.max(0, Number(config.adShareSpeedWeight ?? 0)));
  const onboardingVersion = Number(config.onboardingVersion) || 1;
  const adCostPerMinuteUsd = Number(config.adCostPerMinuteUsd) || 0.015;
  const adUserSharePercent = Number(config.adUserSharePercent) ?? 60;
  const coinValueUsd = Number(config.coinValueUsd) || 0.10;
  const coinValuePkr = Number(config.coinValuePkr) || 28.0;
  const hubBrand = String(config.hubBrand || 'NexVora').trim() || 'NexVora';
  const autoWithdrawLimit =
    config.autoWithdrawLimit !== undefined && config.autoWithdrawLimit !== null
      ? Math.max(0, Number(config.autoWithdrawLimit))
      : 100;

  return {
    ...config,
    _id: config.id,
    hubBrand,
    autoWithdrawLimit,
    maxMiningMultiplier,
    maxMiningRatePerMin,
    adShareSpeedWeight,
    // Legacy Nexvora frontend compatibility fields
    miningRate,
    coinValue: coinValueUsd,
    maxMiningMinutesPerSync: Math.round((config.maxBackgroundHours || 24) * 60),
    features: {
      basicMining: config.basicMiningEnabled !== false,
      adMining: config.adMiningEnabled !== false,
      ads: true,
      surveys: true,
      forms: true,
    },
    externalWallets: Array.isArray(config.externalWallets) ? config.externalWallets : DEFAULT_EXTERNAL_WALLETS,
    boostPackages: Array.isArray(config.boostPackages) ? config.boostPackages : DEFAULT_BOOST_PACKAGES,
    adNetworksConfig: Array.isArray(config.adNetworksConfig) && config.adNetworksConfig.length > 0 ? config.adNetworksConfig : DEFAULT_AD_NETWORKS,
    entryPopup: {
      enabled: config.entryPopupEnabled !== false,
      version: Number(config.entryPopupVersion) || 1,
      title: config.entryPopupTitle || 'Welcome to NexVora Cloud Mining',
      message: config.entryPopupMessage || 'Enable sponsor ads on your session to unlock boosted NVX cloud mining speeds.',
      allowAdToggle: config.entryPopupAllowAdToggle !== false,
      ctaLabel: config.entryPopupCtaLabel || 'Continue & Enable Ads',
    },
    entryPopupEnabled: config.entryPopupEnabled !== false,
    entryPopupVersion: Number(config.entryPopupVersion) || 1,
    entryPopupTitle: config.entryPopupTitle || 'Welcome to NexVora Cloud Mining',
    entryPopupMessage: config.entryPopupMessage || 'Enable sponsor ads on your session to unlock boosted NVX cloud mining speeds.',
    entryPopupAllowAdToggle: config.entryPopupAllowAdToggle !== false,
    entryPopupCtaLabel: config.entryPopupCtaLabel || 'Continue & Enable Ads',
    adBoostMultiplier,
    singleAdTierMultiplier,
    dualAdTierMultiplier,
    onboardingVersion,
    adCostPerMinuteUsd,
    adUserSharePercent,
    coinValueUsd,
    coinValuePkr,
  };
}

function computeAdTier(account, config) {
  const notifOn = Boolean(account?.adNotificationEnabled);
  const overlayOn = Boolean(account?.adOverlayEnabled);
  const enabledCount = (notifOn ? 1 : 0) + (overlayOn ? 1 : 0);
  const maxMult = Math.max(1, Number(config?.maxMiningMultiplier) || 3.0);
  if (enabledCount === 0) {
    return { tier: 'none', enabledCount: 0, multiplier: 0, adRevFactor: 0, canMine: false };
  }
  if (enabledCount === 1) {
    return {
      tier: 'single',
      enabledCount: 1,
      multiplier: Math.min(maxMult, Math.max(1, Number(config?.singleAdTierMultiplier) || 1.5)),
      adRevFactor: 0.6,
      canMine: true,
    };
  }
  return {
    tier: 'dual',
    enabledCount: 2,
    multiplier: Math.min(maxMult, Math.max(1, Number(config?.dualAdTierMultiplier) || 3.0)),
    adRevFactor: 1.0,
    canMine: true,
  };
}

function getActiveBoostMultiplier(account) {
  const now = new Date();
  const boosts = Array.isArray(account?.activeBoosts) ? account.activeBoosts : [];
  return boosts
    .filter((b) => b && b.expiresAt && new Date(b.expiresAt) > now)
    .reduce((acc, b) => acc * (Number(b.multiplier) || 1), 1.0);
}

/**
 * Settles any elapsed cloud-mining time since `session.lastSyncedAt` (capped at
 * `config.maxBackgroundHours`, default 24h) so mining continues uninterrupted
 * even when the user closes, navigates away, or locks their mobile screen.
 */
async function settleSessionEarnings(accountId, explicitConfig = null) {
  const [account, session, config] = await Promise.all([
    prisma.novaAccount.findUnique({ where: { id: accountId } }),
    prisma.novaMiningSession.findUnique({ where: { accountId } }),
    explicitConfig ? Promise.resolve(explicitConfig) : getOrCreateNovaConfig(),
  ]);

  if (!account || !session || !session.isActive) {
    return { account, session, config, settledNvx: 0, adRevUsd: 0 };
  }

  const now = new Date();
  const lastSync = new Date(session.lastSyncedAt || session.startTime);
  const maxSeconds = Math.max(60, Math.round((Number(config.maxBackgroundHours) || 24) * 3600));
  const rawSeconds = Math.max(0, Math.floor((now.getTime() - lastSync.getTime()) / 1000));
  const elapsedSeconds = Math.min(rawSeconds, maxSeconds);

  if (elapsedSeconds < 2) {
    return { account, session, config, settledNvx: 0, adRevUsd: 0 };
  }

  const elapsedMin = elapsedSeconds / 60;
  const boostMult = getActiveBoostMultiplier(account);
  const hashrate = Number(account.hashrate) || 1.0;
  const ratePerMin = Number(config.miningRatePerMin) || 0.002;
  const coinValueUsd = Math.max(0.0001, Number(config.coinValueUsd) || 0.10);
  const maxMult = Math.max(1, Number(config.maxMiningMultiplier) || 3.0);
  const maxRatePerMin = config.maxMiningRatePerMin !== undefined && config.maxMiningRatePerMin !== null
    ? Number(config.maxMiningRatePerMin)
    : 0.015;
  const shareSpeedWeight = Math.min(100, Math.max(0, Number(config.adShareSpeedWeight ?? 0))) / 100;

  const tierInfo = computeAdTier(account, config);
  const effectiveTier = tierInfo.canMine
    ? tierInfo
    : session.adSupported
      ? { tier: 'single', multiplier: Number(config.singleAdTierMultiplier) || 1.5, adRevFactor: 0.6, canMine: true }
      : tierInfo;

  const adMult = session.adSupported && config.adMiningEnabled !== false && effectiveTier.canMine
    ? Math.max(1, effectiveTier.multiplier)
    : 1;
  const combinedMultiplier = Math.min(maxMult, Math.max(1, boostMult) * adMult);

  let baseNvx = ratePerMin * elapsedMin * hashrate * Math.min(maxMult, Math.max(1, boostMult));
  let adBonusNvx = Math.max(0, ratePerMin * elapsedMin * hashrate * combinedMultiplier - baseNvx);
  let userAdShareNvx = 0;
  let adRevUsd = 0;
  let platformAdShareUsd = 0;
  let newImpressions = 0;

  if (session.adSupported && config.adMiningEnabled !== false && effectiveTier.canMine) {
    adRevUsd = elapsedMin * (Number(config.adCostPerMinuteUsd) || 0.015) * effectiveTier.adRevFactor;
    const sharePct = Math.min(100, Math.max(0, Number(config.adUserSharePercent) || 60));
    const userShareUsd = adRevUsd * (sharePct / 100);
    platformAdShareUsd = Math.max(0, adRevUsd - userShareUsd);
    // Controlled ad speed contribution (default 0% in speed so ad share never spikes rate unexpectedly)
    userAdShareNvx = (userShareUsd / coinValueUsd) * shareSpeedWeight;
    newImpressions = Math.max(1, Math.floor(elapsedSeconds / 30));
  }

  let totalEarnedNvx = Math.max(0, baseNvx + adBonusNvx + userAdShareNvx);
  if (maxRatePerMin > 0) {
    const capNvxForWindow = maxRatePerMin * elapsedMin;
    if (totalEarnedNvx > capNvxForWindow) {
      const ratio = capNvxForWindow / totalEarnedNvx;
      baseNvx *= ratio;
      adBonusNvx *= ratio;
      userAdShareNvx *= ratio;
      totalEarnedNvx = capNvxForWindow;
    }
  }
  const totalUsdValue = totalEarnedNvx * coinValueUsd;

  const [updatedAccount, updatedSession] = await Promise.all([
    prisma.novaAccount.update({
      where: { id: account.id },
      data: {
        balance: { increment: totalEarnedNvx },
        miningEarnings: { increment: baseNvx },
        adEarningsNvx: { increment: adBonusNvx + userAdShareNvx },
        adRevenueGeneratedUsd: { increment: adRevUsd },
      },
    }),
    prisma.novaMiningSession.update({
      where: { id: session.id },
      data: {
        lastSyncedAt: now,
        adTier: effectiveTier.tier,
        accumulatedReward: { increment: totalEarnedNvx },
        adBonusReward: { increment: adBonusNvx + userAdShareNvx },
        adRevenueUsd: { increment: adRevUsd },
        adImpressions: { increment: newImpressions },
        totalActiveSeconds: { increment: elapsedSeconds },
      },
    }),
  ]);

  if (platformAdShareUsd > 0) {
    await prisma.novaConfig.update({
      where: { id: config.id },
      data: { platformAdRevenueUsd: { increment: platformAdShareUsd } },
    });
  }

  if (totalEarnedNvx >= 0.000001) {
    const mins = (elapsedSeconds / 60).toFixed(1);
    await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: session.adSupported ? 'ad_reward' : 'mining',
        amount: Number(totalEarnedNvx.toFixed(8)),
        currency: 'NVX',
        usdValue: Number(totalUsdValue.toFixed(6)),
        status: 'completed',
        source: session.adSupported ? `Cloud Ad-Mining (${effectiveTier.tier.toUpperCase()} ${effectiveTier.multiplier}x)` : 'Cloud Mining Node',
        destination: account.walletAddress,
        txHash: `MINE-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
        note: session.adSupported
          ? `Cold mining (${mins}m · ${effectiveTier.tier} tier ${effectiveTier.multiplier}x · +${(adBonusNvx + userAdShareNvx).toFixed(6)} ad bonus)`
          : `Background cloud mining (${mins}m)`,
        meta: {
          elapsedSeconds,
          adSupported: session.adSupported,
          adTier: effectiveTier.tier,
          tierMultiplier: effectiveTier.multiplier,
          baseNvx,
          adBonusNvx: adBonusNvx + userAdShareNvx,
          adRevUsd,
          platformAdShareUsd,
        },
      },
    });
  }

  emitToNovaAccount(account.id, 'nova:balance-updated', {
    balance: updatedAccount.balance,
    accumulatedReward: updatedSession.accumulatedReward,
  });

  return { account: updatedAccount, session: updatedSession, config, settledNvx: totalEarnedNvx, adRevUsd };
}

// ===========================================================================
// PUBLIC & USER ENDPOINTS (/api/nova/*)
// ===========================================================================

async function getPublicConfig(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    res.json(formatPublicConfig(config));
  } catch (err) {
    next(err);
  }
}

// Secret-safe live diagnostic endpoint for verifying hot wallet, RPC, and NVX contract readiness
async function getPayoutHealth(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const diagnostics = await getLivePayoutDiagnostics(config);
    res.json(diagnostics);
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    const { account, session, config } = await settleSessionEarnings(req.novaAccount.id);
    const acc = account || req.novaAccount;
    const tierInfo = computeAdTier(acc, config);
    const needsOnboarding = (Number(acc.onboardingCompletedVersion) || 0) < (Number(config.onboardingVersion) || 1);
    res.json({
      ...withLegacyId(acc),
      isAdmin: false,
      showAdRewardsBox: acc.showAdRewardsBox !== false,
      activeBoosts: Array.isArray(acc.activeBoosts) ? acc.activeBoosts : [],
      needsOnboarding,
      adTier: tierInfo.tier,
      activeMultiplier: tierInfo.multiplier,
      canStartMining: tierInfo.canMine && !needsOnboarding,
      session: session ? withLegacyId(session) : { isActive: false, adSupported: acc.adMiningOptIn, adTier: tierInfo.tier },
      config: formatPublicConfig(config),
    });
  } catch (err) {
    next(err);
  }
}

async function getMiningSession(req, res, next) {
  try {
    const { account, session, config, settledNvx } = await settleSessionEarnings(req.novaAccount.id);
    const acc = account || req.novaAccount;
    const tierInfo = computeAdTier(acc, config);
    const needsOnboarding = (Number(acc.onboardingCompletedVersion) || 0) < (Number(config.onboardingVersion) || 1);
    const sess = session || {
      isActive: false,
      adSupported: Boolean(acc.adMiningOptIn),
      adTier: tierInfo.tier,
      accumulatedReward: 0,
      adBonusReward: 0,
      adImpressions: 0,
      adRevenueUsd: 0,
      totalActiveSeconds: 0,
    };

    res.json({
      ...withLegacyId(sess),
      hashrate: acc.hashrate || 1.0,
      balance: acc.balance || 0,
      miningEarnings: acc.miningEarnings || 0,
      adEarningsNvx: acc.adEarningsNvx || 0,
      adRevenueGeneratedUsd: acc.adRevenueGeneratedUsd || 0,
      showAdRewardsBox: acc.showAdRewardsBox !== false,
      adMiningOptIn: acc.adMiningOptIn,
      adNotificationEnabled: Boolean(acc.adNotificationEnabled),
      adOverlayEnabled: Boolean(acc.adOverlayEnabled),
      devicePermissionGranted: Boolean(acc.devicePermissionGranted),
      onboardingCompletedVersion: Number(acc.onboardingCompletedVersion) || 0,
      needsOnboarding,
      adTier: tierInfo.tier,
      activeMultiplier: tierInfo.multiplier,
      canStartMining: tierInfo.canMine && !needsOnboarding,
      boosts: Array.isArray(acc.activeBoosts) ? acc.activeBoosts : [],
      settledNvx,
      config: formatPublicConfig(config),
    });
  } catch (err) {
    next(err);
  }
}

async function startMining(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    if (config.basicMiningEnabled === false) {
      return res.status(403).json({ error: 'Mining is currently paused by the platform admin.' });
    }

    const account = req.novaAccount;
    const tierInfo = computeAdTier(account, config);
    const needsOnboarding = (Number(account.onboardingCompletedVersion) || 0) < (Number(config.onboardingVersion) || 1);
    if (!tierInfo.canMine || needsOnboarding) {
      return res.status(403).json({
        error: 'Enable at least one required ad permission in Setup or Settings before starting Cold Mining.',
        code: 'PERMISSIONS_REQUIRED',
      });
    }

    const adSupported = config.adMiningEnabled !== false;
    const now = new Date();
    const existing = await prisma.novaMiningSession.findUnique({ where: { accountId: account.id } });

    let session;
    if (existing && existing.isActive) {
      await settleSessionEarnings(account.id, config);
      session = await prisma.novaMiningSession.update({
        where: { id: existing.id },
        data: { adSupported, adTier: tierInfo.tier, lastSyncedAt: now },
      });
    } else if (existing) {
      session = await prisma.novaMiningSession.update({
        where: { id: existing.id },
        data: {
          isActive: true,
          adSupported,
          adTier: tierInfo.tier,
          startTime: now,
          lastSyncedAt: now,
          endTime: null,
        },
      });
    } else {
      session = await prisma.novaMiningSession.create({
        data: {
          accountId: account.id,
          isActive: true,
          adSupported,
          adTier: tierInfo.tier,
          startTime: now,
          lastSyncedAt: now,
        },
      });
    }

    const updatedAccount = await prisma.novaAccount.update({
      where: { id: account.id },
      data: { adMiningOptIn: adSupported },
    });

    emitToAdmin('nova:session-updated', { accountId: account.id, email: account.email, isActive: true, adSupported, adTier: tierInfo.tier });

    res.json({
      ...withLegacyId(session),
      hashrate: updatedAccount.hashrate || 1.0,
      balance: updatedAccount.balance || 0,
      adMiningOptIn: updatedAccount.adMiningOptIn,
      adTier: tierInfo.tier,
      activeMultiplier: tierInfo.multiplier,
      canStartMining: true,
      accumulatedReward: session.accumulatedReward || 0,
    });
  } catch (err) {
    next(err);
  }
}

async function syncMining(req, res, next) {
  try {
    const session = await prisma.novaMiningSession.findUnique({ where: { accountId: req.novaAccount.id } });
    if (!session || !session.isActive) {
      return res.status(404).json({ error: 'No active mining session found.' });
    }

    const settled = await settleSessionEarnings(req.novaAccount.id);
    res.json({
      reward: settled.settledNvx,
      accumulatedReward: settled.session?.accumulatedReward || 0,
      adBonusReward: settled.session?.adBonusReward || 0,
      adRevenueUsd: settled.session?.adRevenueUsd || 0,
      totalActiveSeconds: settled.session?.totalActiveSeconds || 0,
      balance: settled.account?.balance || 0,
      miningEarnings: settled.account?.miningEarnings || 0,
      adEarningsNvx: settled.account?.adEarningsNvx || 0,
      isActive: settled.session?.isActive ?? false,
      adSupported: settled.session?.adSupported ?? false,
      lastSyncedAt: settled.session?.lastSyncedAt,
    });
  } catch (err) {
    next(err);
  }
}

async function updatePermissions(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const b = req.body || {};

    const existing = await prisma.novaMiningSession.findUnique({ where: { accountId: req.novaAccount.id } });
    if (existing && existing.isActive) {
      await settleSessionEarnings(req.novaAccount.id, config);
    }

    const notifOn = b.adNotificationEnabled !== undefined
      ? Boolean(b.adNotificationEnabled)
      : Boolean(req.novaAccount.adNotificationEnabled);
    const overlayOn = b.adOverlayEnabled !== undefined
      ? Boolean(b.adOverlayEnabled)
      : Boolean(req.novaAccount.adOverlayEnabled);
    const deviceGranted = b.devicePermissionGranted !== undefined
      ? Boolean(b.devicePermissionGranted)
      : Boolean(req.novaAccount.devicePermissionGranted);

    const anyEnabled = notifOn || overlayOn;
    const nextOnboardingVersion =
      b.completeOnboarding && anyEnabled
        ? Number(config.onboardingVersion) || 1
        : Number(req.novaAccount.onboardingCompletedVersion) || 0;

    const updatedAccount = await prisma.novaAccount.update({
      where: { id: req.novaAccount.id },
      data: {
        adNotificationEnabled: notifOn,
        adOverlayEnabled: overlayOn,
        devicePermissionGranted: deviceGranted,
        adMiningOptIn: anyEnabled,
        onboardingCompletedVersion: nextOnboardingVersion,
      },
    });

    const tierInfo = computeAdTier(updatedAccount, config);
    const needsOnboarding = (Number(updatedAccount.onboardingCompletedVersion) || 0) < (Number(config.onboardingVersion) || 1);

    let updatedSession = existing;
    if (existing) {
      if (!tierInfo.canMine && existing.isActive) {
        updatedSession = await prisma.novaMiningSession.update({
          where: { id: existing.id },
          data: { isActive: false, adSupported: false, adTier: 'none', endTime: new Date() },
        });
      } else {
        updatedSession = await prisma.novaMiningSession.update({
          where: { id: existing.id },
          data: { adSupported: tierInfo.canMine, adTier: tierInfo.tier },
        });
      }
    }

    emitToAdmin('nova:session-updated', { accountId: updatedAccount.id, adTier: tierInfo.tier, isActive: Boolean(updatedSession?.isActive) });

    res.json({
      adNotificationEnabled: updatedAccount.adNotificationEnabled,
      adOverlayEnabled: updatedAccount.adOverlayEnabled,
      devicePermissionGranted: updatedAccount.devicePermissionGranted,
      onboardingCompletedVersion: updatedAccount.onboardingCompletedVersion,
      needsOnboarding,
      adTier: tierInfo.tier,
      activeMultiplier: tierInfo.multiplier,
      canStartMining: tierInfo.canMine && !needsOnboarding,
      session: updatedSession ? withLegacyId(updatedSession) : null,
      balance: updatedAccount.balance,
    });
  } catch (err) {
    next(err);
  }
}

async function toggleAdMining(req, res, next) {
  req.body = {
    adNotificationEnabled: Boolean(req.body?.enabled),
    adOverlayEnabled: Boolean(req.body?.enabled),
    completeOnboarding: Boolean(req.body?.enabled),
  };
  return updatePermissions(req, res, next);
}

async function getUserNotifications(req, res, next) {
  try {
    const email = req.novaAccount.email;
    const all = await prisma.novaNotification.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    const visible = all.filter((n) => !n.targetEmail || n.targetEmail.toLowerCase() === email);
    const readIds = new Set(Array.isArray(req.novaAccount.readNotificationIds) ? req.novaAccount.readNotificationIds : []);
    const notifications = visible.map((n) => ({
      ...withLegacyId(n),
      isRead: readIds.has(n.id),
    }));
    const unreadCount = notifications.filter((n) => !n.isRead).length;
    res.json({ notifications, unreadCount });
  } catch (err) {
    next(err);
  }
}

async function markNotificationsRead(req, res, next) {
  try {
    const { ids, markAll } = req.body || {};
    const existing = new Set(Array.isArray(req.novaAccount.readNotificationIds) ? req.novaAccount.readNotificationIds : []);
    if (markAll) {
      const all = await prisma.novaNotification.findMany({ where: { isActive: true }, select: { id: true } });
      all.forEach((n) => existing.add(n.id));
    } else if (Array.isArray(ids)) {
      ids.forEach((id) => existing.add(String(id)));
    }
    const readList = Array.from(existing);
    await prisma.novaAccount.update({
      where: { id: req.novaAccount.id },
      data: { readNotificationIds: readList },
    });
    res.json({ ok: true, readCount: readList.length });
  } catch (err) {
    next(err);
  }
}

async function stopMining(req, res, next) {
  try {
    const existing = await prisma.novaMiningSession.findUnique({ where: { accountId: req.novaAccount.id } });
    if (!existing || !existing.isActive) {
      return res.status(404).json({ error: 'No active mining session to stop.' });
    }

    const settled = await settleSessionEarnings(req.novaAccount.id);
    const now = new Date();
    const stopped = await prisma.novaMiningSession.update({
      where: { id: existing.id },
      data: { isActive: false, endTime: now, lastSyncedAt: now },
    });

    emitToAdmin('nova:session-updated', { accountId: req.novaAccount.id, isActive: false });

    res.json({
      message: 'Cloud mining session stopped',
      totalReward: stopped.accumulatedReward || 0,
      accumulatedReward: stopped.accumulatedReward || 0,
      balance: settled.account?.balance || 0,
      session: withLegacyId(stopped),
    });
  } catch (err) {
    next(err);
  }
}

async function buyBoost(req, res, next) {
  try {
    const { boostId } = req.body;
    const config = await getOrCreateNovaConfig();
    const packages = Array.isArray(config.boostPackages) ? config.boostPackages : DEFAULT_BOOST_PACKAGES;
    const pkg = packages.find((p) => p.id === boostId);
    if (!pkg) return res.status(404).json({ error: 'Boost package not found.' });

    const account = req.novaAccount;
    if (account.balance < pkg.price) {
      return res.status(400).json({ error: `Insufficient NVX balance for ${pkg.name}` });
    }

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + (Number(pkg.durationDays) || 1));
    const currentBoosts = Array.isArray(account.activeBoosts) ? account.activeBoosts : [];
    const newBoosts = [...currentBoosts, { type: pkg.name, multiplier: pkg.multiplier, expiresAt: expiresAt.toISOString() }];

    const updated = await prisma.novaAccount.update({
      where: { id: account.id },
      data: { balance: { decrement: pkg.price }, activeBoosts: newBoosts },
    });

    const boostTxHash = `BOOST-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: 'purchase',
        amount: pkg.price,
        currency: 'NVX',
        usdValue: pkg.price * (config.coinValueUsd || 0.1),
        status: 'completed',
        source: account.walletAddress,
        destination: config.merchantNexoraWallet || 'Platform Boost Store',
        txHash: boostTxHash,
        note: `Purchased ${pkg.name} (${pkg.multiplier}x)`,
      },
    });

    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: boostTxHash,
        category: 'boost_purchase',
        module: 'nexvora',
        title: `Mining Boost Activated (${pkg.name})`,
        amount: pkg.price,
        currency: 'NVX',
        secondaryAmount: Number((pkg.price * (config.coinValueUsd || 0.1)).toFixed(2)),
        secondaryCurrency: 'USD',
        status: 'completed',
        paymentMethod: 'nexora',
        walletType: 'nexora',
        sourceWallet: account.walletAddress,
        destinationWallet: config.merchantNexoraWallet || 'Platform Boost Store',
        userEmail: account.email,
        novaAccountId: account.id,
        onChainTxHash: boostTxHash,
        note: `Activated ${pkg.name} (${pkg.multiplier}x mining multiplier)`,
        meta: { popupEligible: false, suppressPopup: true },
      },
      { admin: false, broadcastPopup: false, emails: [account.email], novaAccountIds: [account.id] }
    );
    automateHardwareOrMiningPurchase({ account, itemName: pkg.name, amountNvx: pkg.price, txRef: boostTxHash }).catch(() => {});

    res.json({ message: 'Boost activated', activeBoosts: newBoosts, balance: updated.balance, transactionReceipt });
  } catch (err) {
    next(err);
  }
}

async function getWallet(req, res, next) {
  try {
    const { account, config } = await settleSessionEarnings(req.novaAccount.id);
    const acc = account || req.novaAccount;
    const txs = await prisma.novaTransaction.findMany({
      where: { accountId: acc.id },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    const externalWallets = Array.isArray(config.externalWallets) ? config.externalWallets : DEFAULT_EXTERNAL_WALLETS;
    const autoWithdrawLimit =
      config.autoWithdrawLimit !== undefined && config.autoWithdrawLimit !== null
        ? Math.max(0, Number(config.autoWithdrawLimit))
        : 100;
    const payoutCfg = resolveMainnetPayoutConfig(config);
    const explorerUrl = payoutCfg.explorerUrl;

    const adRewardTxs = txs.filter((t) => t.type === 'ad_reward' || t.type === 'ad_payout');
    const enrichedHistory = txs.map((t) => {
      const realHash = isRealEvmTxHash(t.txHash);
      const meta = t.meta && typeof t.meta === 'object' ? t.meta : {};
      return {
        ...withLegacyId(t),
        isRealOnChainHash: realHash,
        explorerTxUrl: realHash ? buildExplorerTxUrl(t.txHash, config) : '',
        onChainBlockNumber: meta.blockNumber || null,
        onChainError: meta.failedReason || meta.lastApprovalError || null,
        autoProcessed: Boolean(meta.autoProcessed),
        readOnly: true,
      };
    });

    res.json({
      balance: acc.balance,
      linkBalance: acc.linkBalance || 0,
      cashBalance: acc.cashBalance || 0,
      miningEarnings: acc.miningEarnings || 0,
      adEarningsNvx: acc.adEarningsNvx || 0,
      showAdRewardsBox: acc.showAdRewardsBox !== false,
      adRewardsSummary: {
        totalAdNvx: Number(acc.adEarningsNvx || 0),
        adRewardCount: adRewardTxs.length,
        lastAdRewardAt: adRewardTxs[0]?.createdAt || null,
      },
      walletAddress: acc.walletAddress,
      isActive: acc.isWalletActive,
      attachedWallet: acc.attachedWallet || null,
      coinValueUsd: config.coinValueUsd,
      coinValuePkr: config.coinValuePkr,
      minWithdrawal: Number(config.minWithdrawal || 0),
      autoWithdrawLimit,
      explorerUrl,
      history: enrichedHistory,
      availableExternal: externalWallets.filter((w) => w.isActive),
    });
  } catch (err) {
    next(err);
  }
}

async function attachExternalWallet(req, res, next) {
  try {
    const { type, address, network } = req.body;
    const attached = { type, address, network };
    await prisma.novaAccount.update({
      where: { id: req.novaAccount.id },
      data: { attachedWallet: attached, isWalletActive: true },
    });
    res.json({ message: 'External wallet linked', attachedWallet: attached });
  } catch (err) {
    next(err);
  }
}

async function transferFunds(req, res, next) {
  try {
    const { recipient, amount, type, sourceLabel, destLabel } = req.body;
    const amountNum = Number(amount);
    if (!amountNum || amountNum <= 0 || Number.isNaN(amountNum)) {
      return res.status(400).json({ error: 'Amount must be greater than zero.' });
    }

    const settled = await settleSessionEarnings(req.novaAccount.id);
    const account = settled.account || req.novaAccount;
    const config = settled.config || (await getOrCreateNovaConfig());

    // For external on-chain withdrawals, validate a proper 0x EVM recipient address directly
    if (type === 'external-withdraw') {
      const targetAddr = String(recipient || account.attachedWallet?.address || '').trim();
      if (!ethers.isAddress(targetAddr)) {
        return res.status(400).json({ error: 'Enter or connect a valid 0x EVM destination address before withdrawing.' });
      }
    }

    if (type === 'internal-to-link') {
      if (account.balance < amountNum) return res.status(400).json({ error: 'Insufficient NVX balance.' });
      await prisma.novaAccount.update({
        where: { id: account.id },
        data: { balance: { decrement: amountNum }, linkBalance: { increment: amountNum } },
      });
    } else if (type === 'link-to-cash') {
      if (account.linkBalance < amountNum) return res.status(400).json({ error: 'Insufficient bridge balance.' });
      const usdCredit = amountNum * (config.coinValueUsd || 0.1);
      await prisma.novaAccount.update({
        where: { id: account.id },
        data: { linkBalance: { decrement: amountNum }, cashBalance: { increment: usdCredit } },
      });
    } else if (type === 'to-sheri-wallet') {
      if (account.balance < amountNum) return res.status(400).json({ error: 'Insufficient NVX balance.' });
      const dsUser = await prisma.user.findUnique({ where: { email: account.email } });
      if (!dsUser) {
        return res.status(400).json({ error: 'Create a Delicious Sheri customer account with the same email first.' });
      }
      const pkrCredit = Number((amountNum * (config.coinValuePkr || 28)).toFixed(2));
      await prisma.novaAccount.update({
        where: { id: account.id },
        data: { balance: { decrement: amountNum } },
      });
      await creditWallet('customer', dsUser.id, pkrCredit, `Converted ${amountNum} NVX to Delicious Sheri store wallet`);
      const tx = await prisma.novaTransaction.create({
        data: {
          accountId: account.id,
          accountEmail: account.email,
          accountName: account.name,
          type: 'store_spend',
          amount: amountNum,
          currency: 'NVX',
          usdValue: amountNum * (config.coinValueUsd || 0.1),
          status: 'completed',
          recipient: dsUser.email,
          source: account.walletAddress,
          destination: `Delicious Sheri Wallet (Rs ${pkrCredit})`,
          txHash: `SHOP-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
          note: `Converted ${amountNum} NVX → Rs ${pkrCredit} Delicious Sheri credit`,
        },
      });
      const transactionReceipt = await recordAndBroadcastTransaction(
        {
          txRef: tx.txHash,
          category: 'wallet_credit',
          module: 'nexvora',
          title: 'Converted NVX to Store Wallet',
          amount: amountNum,
          currency: 'NVX',
          secondaryAmount: pkrCredit,
          secondaryCurrency: 'PKR',
          status: 'completed',
          paymentMethod: 'nexora',
          walletType: 'nexora',
          sourceWallet: account.walletAddress,
          destinationWallet: `Delicious Sheri Wallet (Rs ${pkrCredit})`,
          userId: dsUser.id,
          userEmail: account.email,
          novaAccountId: account.id,
          onChainTxHash: tx.txHash,
          note: tx.note,
          meta: { popupEligible: false, suppressPopup: true },
        },
        { admin: false, broadcastPopup: false, userIds: [dsUser.id], emails: [account.email], novaAccountIds: [account.id] }
      );
      return res.json({ message: `Converted ${amountNum} NVX to Rs ${pkrCredit} in your Delicious Sheri Wallet!`, pkrCredit, transaction: withLegacyId(tx), transactionReceipt });
    } else if (type === 'p2p-transfer') {
      if (account.balance < amountNum) return res.status(400).json({ error: 'Insufficient NVX balance.' });
      const targetEmail = String(recipient || '').trim().toLowerCase();
      const target = await prisma.novaAccount.findFirst({
        where: { OR: [{ email: targetEmail }, { walletAddress: String(recipient || '').trim() }] },
      });
      if (!target) return res.status(404).json({ error: 'Recipient wallet or email not found.' });
      if (target.id === account.id) return res.status(400).json({ error: 'Cannot transfer to yourself.' });

      await prisma.$transaction([
        prisma.novaAccount.update({ where: { id: account.id }, data: { balance: { decrement: amountNum } } }),
        prisma.novaAccount.update({ where: { id: target.id }, data: { balance: { increment: amountNum } } }),
      ]);

      const p2pTxRef = `P2P-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
      const senderInfo = {
        id: account.id,
        name: account.name || account.email,
        email: account.email,
        walletAddress: account.walletAddress,
      };
      const recipientInfo = {
        id: target.id,
        name: target.name || target.email,
        email: target.email,
        walletAddress: target.walletAddress,
      };
      const senderLabel = senderInfo.name && senderInfo.name !== senderInfo.email
        ? `${senderInfo.name} (${senderInfo.email})`
        : senderInfo.email || senderInfo.walletAddress;
      const recipientLabel = recipientInfo.name && recipientInfo.name !== recipientInfo.email
        ? `${recipientInfo.name} (${recipientInfo.email})`
        : recipientInfo.email || recipientInfo.walletAddress;

      await prisma.novaTransaction.create({
        data: {
          accountId: target.id,
          accountEmail: target.email,
          accountName: target.name,
          type: 'p2p_transfer',
          amount: amountNum,
          currency: 'NVX',
          usdValue: amountNum * (config.coinValueUsd || 0.1),
          status: 'completed',
          recipient: target.email,
          source: account.walletAddress || account.email,
          destination: target.walletAddress || target.email,
          txHash: `P2P-IN-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
          note: `Received ${amountNum} NVX from ${senderLabel}`,
          meta: {
            isP2P: true,
            popupEligible: true,
            transferType: 'p2p-transfer',
            direction: 'received',
            parentTxRef: p2pTxRef,
            sender: senderInfo,
            recipient: recipientInfo,
          },
        },
      });

      const tx = await prisma.novaTransaction.create({
        data: {
          accountId: account.id,
          accountEmail: account.email,
          accountName: account.name,
          type: 'p2p_transfer',
          amount: amountNum,
          currency: 'NVX',
          usdValue: amountNum * (config.coinValueUsd || 0.1),
          status: 'completed',
          recipient: target.email,
          source: account.walletAddress || account.email,
          destination: target.walletAddress || target.email,
          txHash: p2pTxRef,
          note: `Sent ${amountNum} NVX from ${senderLabel} to ${recipientLabel}`,
          meta: {
            isP2P: true,
            popupEligible: true,
            transferType: 'p2p-transfer',
            direction: 'sent',
            parentTxRef: p2pTxRef,
            sender: senderInfo,
            recipient: recipientInfo,
          },
        },
      });

      const transactionReceipt = await recordAndBroadcastTransaction(
        {
          txRef: p2pTxRef,
          category: 'p2p_transfer',
          module: 'nexvora',
          title: `P2P Coin Transfer (${amountNum} NVX)`,
          amount: amountNum,
          currency: 'NVX',
          secondaryAmount: Number((amountNum * (config.coinValuePkr || 28)).toFixed(2)),
          secondaryCurrency: 'PKR',
          status: 'completed',
          paymentMethod: 'nexora',
          walletType: 'nexora',
          sourceWallet: account.walletAddress || account.email,
          destinationWallet: target.walletAddress || target.email,
          userEmail: account.email,
          novaAccountId: account.id,
          onChainTxHash: p2pTxRef,
          note: `Transferred ${amountNum} NVX from ${senderLabel} to ${recipientLabel}`,
          meta: {
            isP2P: true,
            popupEligible: true,
            transferType: 'p2p-transfer',
            parentTxRef: p2pTxRef,
            sender: senderInfo,
            recipient: recipientInfo,
          },
        },
        {
          admin: false,
          broadcastPopup: true,
          emails: [account.email, target.email].filter(Boolean),
          novaAccountIds: [account.id, target.id].filter(Boolean),
        }
      );

      return res.json({
        message: `Transferred ${amountNum} NVX to ${recipientLabel}`,
        transaction: withLegacyId(tx),
        transactionReceipt,
      });
    } else if (type === 'external-withdraw') {
      const cleanRecipient = ethers.getAddress(String(recipient || account.attachedWallet?.address || '').trim());
      if (account.balance < amountNum) {
        return res.status(400).json({ error: 'Insufficient NVX balance.' });
      }
      if (amountNum < (config.minWithdrawal || 0)) {
        return res.status(400).json({ error: `Minimum withdrawal is ${config.minWithdrawal} NVX.` });
      }

      // Atomic debit so concurrent withdrawal requests can never double-spend
      const debited = await prisma.novaAccount.updateMany({
        where: { id: account.id, balance: { gte: amountNum } },
        data: { balance: { decrement: amountNum } },
      });
      if (!debited || debited.count === 0) {
        return res.status(400).json({ error: 'Insufficient NVX balance.' });
      }

      const autoWithdrawLimit =
        config.autoWithdrawLimit !== undefined && config.autoWithdrawLimit !== null
          ? Math.max(0, Number(config.autoWithdrawLimit))
          : 100;
      const shouldAutoBroadcast = autoWithdrawLimit > 0 && amountNum <= autoWithdrawLimit;

      // HYBRID ROUTE A: Small withdrawal (<= autoWithdrawLimit) -> Broadcast directly on NexVora Mainnet
      if (shouldAutoBroadcast) {
        try {
          const onChainResult = await broadcastNvxOnChainWithdrawal({
            toAddress: cleanRecipient,
            amountNvx: amountNum,
            novaConfig: config,
          });

          const txStatus = onChainResult.status === 'confirmed' ? 'confirmed' : 'pending';
          const tx = await prisma.novaTransaction.create({
            data: {
              accountId: account.id,
              accountEmail: account.email,
              accountName: account.name,
              type: 'withdraw',
              amount: amountNum,
              currency: 'NVX',
              usdValue: amountNum * (config.coinValueUsd || 0.1),
              status: txStatus,
              recipient: cleanRecipient,
              source: sourceLabel || account.walletAddress || 'NexVora Mining Wallet',
              destination: destLabel || cleanRecipient,
              txHash: onChainResult.txHash,
              note:
                txStatus === 'confirmed'
                  ? `Auto on-chain payout confirmed on NexVora Mainnet (Block #${onChainResult.blockNumber || 0})`
                  : `Auto on-chain payout broadcast to NexVora Mainnet (awaiting block confirmation)`,
              meta: {
                onChain: true,
                autoProcessed: true,
                mode: onChainResult.mode,
                chainId: onChainResult.chainId,
                contractAddress: onChainResult.contractAddress,
                blockNumber: onChainResult.blockNumber,
                gasUsed: onChainResult.gasUsed,
                explorerTxUrl: onChainResult.explorerTxUrl,
                destinationAddress: cleanRecipient,
              },
            },
          });

          const transactionReceipt = await recordAndBroadcastTransaction(
            {
              txRef: onChainResult.txHash,
              category: 'withdrawal',
              module: 'nexvora',
              title: `On-Chain NVX Withdrawal (${amountNum} NVX)`,
              amount: amountNum,
              currency: 'NVX',
              secondaryAmount: Number((amountNum * (config.coinValuePkr || 28)).toFixed(2)),
              secondaryCurrency: 'PKR',
              status: txStatus === 'confirmed' ? 'completed' : 'pending',
              paymentMethod: 'nexora',
              walletType: 'evm',
              sourceWallet: tx.source,
              destinationWallet: cleanRecipient,
              userEmail: account.email,
              novaAccountId: account.id,
              onChainTxHash: onChainResult.txHash,
              note: tx.note,
              meta: {
                popupEligible: false,
                suppressPopup: true,
                transferType: type,
                explorerTxUrl: onChainResult.explorerTxUrl,
              },
            },
            {
              admin: true,
              broadcastPopup: false,
              emails: [account.email].filter(Boolean),
              novaAccountIds: [account.id].filter(Boolean),
            }
          );

          emitToAdmin('nova:session-updated', { type: 'withdrawal', id: tx.id, status: txStatus });
          return res.json({
            ok: true,
            mode: 'auto_onchain',
            message:
              txStatus === 'confirmed'
                ? `${amountNum} NVX sent on-chain to ${cleanRecipient.slice(0, 6)}...${cleanRecipient.slice(-4)}! TxHash: ${onChainResult.txHash.slice(0, 12)}...`
                : `${amountNum} NVX broadcast on-chain! Track live confirmation via explorer.`,
            transaction: {
              ...withLegacyId(tx),
              isRealOnChainHash: true,
              explorerTxUrl: onChainResult.explorerTxUrl,
            },
            transactionReceipt,
          });
        } catch (chainErr) {
          // CRITICAL SAFETY: On-chain transfer failed -> refund user balance immediately so tokens are never lost
          await prisma.novaAccount.update({
            where: { id: account.id },
            data: { balance: { increment: amountNum } },
          });

          const failedTx = await prisma.novaTransaction.create({
            data: {
              accountId: account.id,
              accountEmail: account.email,
              accountName: account.name,
              type: 'withdraw',
              amount: amountNum,
              currency: 'NVX',
              usdValue: amountNum * (config.coinValueUsd || 0.1),
              status: 'failed',
              recipient: cleanRecipient,
              source: sourceLabel || account.walletAddress || 'NexVora Mining Wallet',
              destination: destLabel || cleanRecipient,
              txHash: chainErr.txHash || null,
              note: `On-chain withdrawal failed & refunded automatically: ${chainErr.message}`,
              meta: {
                onChain: false,
                autoProcessed: true,
                refunded: true,
                errorCode: chainErr.code || 'BROADCAST_FAILED',
                failedReason: chainErr.message,
                destinationAddress: cleanRecipient,
              },
            },
          });

          emitToAdmin('nova:session-updated', { type: 'withdrawal', id: failedTx.id, status: 'failed' });
          return res.status(Number(chainErr.statusCode || 502)).json({
            ok: false,
            refunded: true,
            errorCode: chainErr.code || 'BROADCAST_FAILED',
            error: `On-chain withdrawal could not be broadcast and your ${amountNum} NVX balance was automatically refunded. Reason: ${chainErr.message}`,
            transaction: withLegacyId(failedTx),
          });
        }
      }

      // HYBRID ROUTE B: Large withdrawal (> autoWithdrawLimit) -> Queue for Admin Approval (no fake txHash)
      const queuedTx = await prisma.novaTransaction.create({
        data: {
          accountId: account.id,
          accountEmail: account.email,
          accountName: account.name,
          type: 'withdraw',
          amount: amountNum,
          currency: 'NVX',
          usdValue: amountNum * (config.coinValueUsd || 0.1),
          status: 'pending_approval',
          recipient: cleanRecipient,
          source: sourceLabel || account.walletAddress || 'NexVora Mining Wallet',
          destination: destLabel || cleanRecipient,
          txHash: null,
          note:
            autoWithdrawLimit > 0
              ? `Pending Admin Approval (exceeds auto-withdrawal limit of ${autoWithdrawLimit} NVX)`
              : 'Pending Admin Approval for on-chain broadcast',
          meta: {
            onChain: false,
            requiresAdminApproval: true,
            thresholdNvx: autoWithdrawLimit,
            destinationAddress: cleanRecipient,
          },
        },
      });

      emitToAdmin('nova:session-updated', { type: 'withdrawal', id: queuedTx.id, status: 'pending_approval' });
      return res.json({
        ok: true,
        mode: 'pending_admin_approval',
        message: `Withdrawal of ${amountNum} NVX queued for Admin Approval (withdrawals above ${autoWithdrawLimit} NVX require admin sign-off before on-chain broadcast).`,
        transaction: {
          ...withLegacyId(queuedTx),
          isRealOnChainHash: false,
          explorerTxUrl: '',
        },
      });
    } else {
      if (account.balance < amountNum) return res.status(400).json({ error: 'Insufficient NVX balance.' });
      await prisma.novaAccount.update({
        where: { id: account.id },
        data: { balance: { decrement: amountNum } },
      });
    }

    const tx = await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: 'withdraw',
        amount: amountNum,
        currency: 'NVX',
        usdValue: amountNum * (config.coinValueUsd || 0.1),
        status: type === 'external-withdraw' ? 'pending' : 'completed',
        recipient: recipient || 'INTERNAL_BRIDGE',
        source: sourceLabel || account.walletAddress || 'Mining Wallet',
        destination: destLabel || recipient || 'Bridge Vault',
        txHash: `TX-${crypto.randomBytes(7).toString('hex').toUpperCase()}`,
        note: `${type} (${amountNum} NVX)`,
      },
    });

    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: tx.txHash,
        category: type === 'external-withdraw' ? 'withdrawal' : 'wallet_credit',
        module: 'nexvora',
        title: `Wallet Transfer (${type})`,
        amount: amountNum,
        currency: 'NVX',
        secondaryAmount: Number((amountNum * (config.coinValuePkr || 28)).toFixed(2)),
        secondaryCurrency: 'PKR',
        status: tx.status,
        paymentMethod: 'nexora',
        walletType: 'nexora',
        sourceWallet: tx.source,
        destinationWallet: tx.destination,
        userEmail: account.email,
        novaAccountId: account.id,
        onChainTxHash: tx.txHash,
        note: tx.note,
        meta: { popupEligible: false, suppressPopup: true, transferType: type },
      },
      {
        admin: false,
        broadcastPopup: false,
        emails: [account.email].filter(Boolean),
        novaAccountIds: [account.id].filter(Boolean),
      }
    );

    res.json({ message: 'Transfer processed successfully', transaction: withLegacyId(tx), transactionReceipt });
  } catch (err) {
    next(err);
  }
}

async function depositFunds(req, res, next) {
  try {
    const { amount, txHash, sourceLabel, destLabel } = req.body;
    const amountNum = Number(amount);
    if (!amountNum || amountNum <= 0) return res.status(400).json({ error: 'Invalid deposit amount.' });
    const config = await getOrCreateNovaConfig();
    const tx = await prisma.novaTransaction.create({
      data: {
        accountId: req.novaAccount.id,
        accountEmail: req.novaAccount.email,
        accountName: req.novaAccount.name,
        type: 'deposit',
        amount: amountNum,
        currency: 'NVX',
        usdValue: amountNum * (config.coinValueUsd || 0.1),
        status: 'pending',
        source: sourceLabel || 'External Source',
        destination: destLabel || req.novaAccount.walletAddress,
        txHash: txHash || `DEP-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
        note: 'Deposit request awaiting admin verification',
      },
    });
    res.status(201).json(withLegacyId(tx));
  } catch (err) {
    next(err);
  }
}

async function getActiveProducts(req, res, next) {
  try {
    await getOrCreateNovaConfig();
    const products = await prisma.novaHardwareProduct.findMany({ where: { isActive: true }, orderBy: { price: 'asc' } });
    res.json(products.map(withLegacyId));
  } catch (err) {
    next(err);
  }
}

async function buyProduct(req, res, next) {
  try {
    const id = asId(req.params.id);
    const product = await prisma.novaHardwareProduct.findUnique({ where: { id } });
    if (!product || !product.isActive) return res.status(404).json({ error: 'Hardware product not found.' });

    const account = req.novaAccount;
    if (account.balance < product.price) {
      return res.status(400).json({ error: 'Insufficient NVX balance.' });
    }

    const boost = Number(product.hashrateVal) || parseFloat(product.hashrate) || 0.5;
    const updated = await prisma.novaAccount.update({
      where: { id: account.id },
      data: {
        balance: { decrement: product.price },
        hashrate: { increment: boost },
      },
    });

    const rigTxHash = `RIG-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: 'purchase',
        amount: product.price,
        currency: 'NVX',
        status: 'completed',
        source: account.walletAddress,
        destination: `Hardware: ${product.name}`,
        txHash: rigTxHash,
        note: `Purchased ${product.name} (+${boost} TH/s)`,
      },
    });

    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: rigTxHash,
        category: 'hardware_purchase',
        module: 'nexvora',
        title: `Hardware Deployed (${product.name})`,
        amount: product.price,
        currency: 'NVX',
        status: 'completed',
        paymentMethod: 'nexora',
        walletType: 'nexora',
        sourceWallet: account.walletAddress,
        destinationWallet: 'Platform Hardware Vault',
        userEmail: account.email,
        novaAccountId: account.id,
        onChainTxHash: rigTxHash,
        note: `Purchased ${product.name} (+${boost} TH/s)`,
        meta: { popupEligible: false, suppressPopup: true },
      },
      { admin: false, broadcastPopup: false, emails: [account.email], novaAccountIds: [account.id] }
    );
    automateHardwareOrMiningPurchase({ account, itemName: product.name, amountNvx: product.price, txRef: rigTxHash }).catch(() => {});

    res.json({ message: 'Hardware deployed!', balance: updated.balance, hashrate: updated.hashrate, transactionReceipt });
  } catch (err) {
    next(err);
  }
}

function enforceHttpsUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  if (s.startsWith('//')) return `https:${s}`;
  if (/^http:\/\/(?!(?:localhost|127\.0\.0\.1)(?:[:/]|$))/i.test(s)) {
    return s.replace(/^http:\/\//i, 'https://');
  }
  return s;
}

function upgradeAdHtmlToHttps(raw) {
  let s = String(raw || '');
  if (!s) return null;
  s = s.replace(/(?:https?:){2,}\/\//gi, 'https://');
  s = s.replace(/(^|["'=\s,(])\/\/([a-z0-9.-]+\.[a-z]{2,})/gi, '$1https://$2');
  s = s.replace(/http:\/\/(?!(?:localhost|127\.0\.0\.1)(?:[:/]|$))/gi, 'https://');
  return s;
}

function formatAdSafe(ad) {
  const mapped = withLegacyId(ad);
  return {
    ...mapped,
    imageUrl: mapped.imageUrl ? enforceHttpsUrl(mapped.imageUrl) : null,
    videoUrl: mapped.videoUrl ? enforceHttpsUrl(mapped.videoUrl) : null,
    targetUrl: mapped.targetUrl ? enforceHttpsUrl(mapped.targetUrl) : null,
    code: mapped.code ? upgradeAdHtmlToHttps(mapped.code) : null,
  };
}

function normalizePageAliases(raw) {
  const val = String(raw || '').trim().toLowerCase().replace(/^\/+/, '');
  if (!val || val === 'home' || val === 'index') return ['home', 'store', 'all', '*'];
  if (val === 'updates' || val === 'notifications') return ['notifications', 'updates'];
  if (val === 'referrals' || val === 'referral') return ['referral', 'referrals'];
  if (val === 'storemining' || val === 'mining' || val === 'nova-mining') return [val, 'mining', 'storemining', 'store'];
  if (val === 'shop' || val === 'product' || val === 'cart' || val === 'checkout') return [val, 'store'];
  return [val];
}

async function getPageAds(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const page = req.params.page || req.query.page || '';
    const requestedAliases = normalizePageAliases(page);
    const networks = Array.isArray(config.adNetworksConfig) && config.adNetworksConfig.length > 0
      ? config.adNetworksConfig
      : DEFAULT_AD_NETWORKS;
    const disabledNetNames = new Set(
      networks.filter((n) => n && n.enabled === false).map((n) => String(n.name || n.key || '').trim().toLowerCase())
    );

    const ads = await prisma.novaAd.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
    const filtered = ads.filter((ad) => {
      if (ad.approvalStatus === 'pending' || ad.approvalStatus === 'rejected') return false;
      const net = String(ad.network || '').trim().toLowerCase();
      if (net && net !== 'all' && disabledNetNames.has(net)) return false;
      if (!page) return true;
      const pages = Array.isArray(ad.displayPages) ? ad.displayPages : [];
      if (pages.length === 0) return true;
      return pages.some((p) => {
        const clean = String(p || '').trim().toLowerCase().replace(/^\/+/, '');
        if (clean === 'all' || clean === 'all pages' || clean === '*') return true;
        return requestedAliases.includes(clean);
      });
    });

    const out = filtered.map(formatAdSafe);

    // Append enabled network defaults that have customUrl or defaultScript configured as fallback rotation slots
    for (const net of networks) {
      if (!net || net.enabled === false) continue;
      const rawScript = upgradeAdHtmlToHttps(net.defaultScript || '');
      const rawUrl = enforceHttpsUrl(net.customUrl || '');
      if (!rawScript && !rawUrl) continue;
      const alreadyHas = out.some((a) => String(a.network || '').trim().toLowerCase() === String(net.name || '').trim().toLowerCase());
      if (!alreadyHas) {
        out.push(
          formatAdSafe({
            id: `net-${net.id || net.key}`,
            title: `${net.name} Slot`,
            network: net.name,
            mediaType: resolveAdMediaType({ code: rawScript || rawUrl, targetUrl: rawUrl }),
            targetUrl: rawUrl,
            code: rawScript || rawUrl,
            displayPages: ['All'],
            position: net.position || 'middle',
            isActive: true,
          })
        );
      }
    }

    res.json(out);
  } catch (err) {
    next(err);
  }
}

async function trackAdEvent(req, res, next) {
  try {
    if (String(req.params.id || '').startsWith('net-')) {
      return res.json({ ok: true, virtual: true });
    }
    const id = asId(req.params.id);
    const eventType = req.body?.event === 'click' ? 'click' : 'impression';
    const ad = await prisma.novaAd.findUnique({ where: { id } });
    if (!ad) return res.status(404).json({ error: 'Ad not found.' });

    const updated = await prisma.novaAd.update({
      where: { id },
      data: eventType === 'click' ? { clicks: { increment: 1 } } : { impressions: { increment: 1 } },
    });
    res.json({ ok: true, impressions: updated.impressions, clicks: updated.clicks });
  } catch (err) {
    next(err);
  }
}

async function listSurveys(req, res, next) {
  try {
    const surveys = await prisma.novaSurvey.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
    res.json(surveys.map(withLegacyId));
  } catch (err) {
    next(err);
  }
}

async function completeSurvey(req, res, next) {
  try {
    const surveyId = asId(req.params.id);
    const survey = await prisma.novaSurvey.findUnique({ where: { id: surveyId } });
    if (!survey || !survey.isActive) return res.status(404).json({ error: 'Survey not found.' });

    const existing = await prisma.novaSurveyResponse.findFirst({
      where: { surveyId, accountId: req.novaAccount.id },
    });
    if (existing) return res.status(400).json({ error: 'You already completed this survey.' });

    const responseText = String(req.body?.response || 'Completed').trim();
    const reward = Number(survey.reward) || 0;
    const config = await getOrCreateNovaConfig();

    await prisma.novaSurveyResponse.create({
      data: {
        surveyId,
        accountId: req.novaAccount.id,
        accountEmail: req.novaAccount.email,
        accountName: req.novaAccount.name,
        response: responseText,
        reward,
      },
    });

    const updated = await prisma.novaAccount.update({
      where: { id: req.novaAccount.id },
      data: { balance: { increment: reward } },
    });

    await prisma.novaTransaction.create({
      data: {
        accountId: req.novaAccount.id,
        accountEmail: req.novaAccount.email,
        accountName: req.novaAccount.name,
        type: 'survey_reward',
        amount: reward,
        currency: 'NVX',
        usdValue: reward * (config.coinValueUsd || 0.1),
        status: 'completed',
        source: `Survey: ${survey.title}`,
        destination: req.novaAccount.walletAddress,
        txHash: `SRV-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
        note: `Completed survey "${survey.title}"`,
      },
    });

    res.json({ message: `Earned ${reward} NVX!`, balance: updated.balance });
  } catch (err) {
    next(err);
  }
}

// ===========================================================================
// ADMIN ENDPOINTS (/api/admin/nova/* — protected by requireAdmin)
// ===========================================================================

async function adminOverview(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const [accounts, activeSessions, txCount] = await Promise.all([
      prisma.novaAccount.findMany(),
      prisma.novaMiningSession.findMany({ where: { isActive: true } }),
      prisma.novaTransaction.count(),
    ]);

    const totalNvx = accounts.reduce((s, a) => s + (a.balance || 0), 0);
    const totalCashUsd = accounts.reduce((s, a) => s + (a.cashBalance || 0), 0);
    const adMiningCount = activeSessions.filter((s) => s.adSupported).length;

    res.json({
      userCount: accounts.length,
      activeMining: activeSessions.length,
      adMiningCount,
      totalTransactions: txCount,
      totalNvx: Number(totalNvx.toFixed(4)),
      totalNVC: Number(totalNvx.toFixed(4)),
      totalCashUsd: Number(totalCashUsd.toFixed(2)),
      totalPortfolioUSD: Number((totalNvx * (config.coinValueUsd || 0.1)).toFixed(2)),
      platformAdRevenueUsd: Number((config.platformAdRevenueUsd || 0).toFixed(4)),
      platformAdDistributedUsd: Number((config.platformAdDistributedUsd || 0).toFixed(4)),
      platformAdRetainedUsd: Number((config.platformAdRetainedUsd || 0).toFixed(4)),
      config: formatPublicConfig(config),
    });
  } catch (err) {
    next(err);
  }
}

async function adminListUsers(req, res, next) {
  try {
    const users = await prisma.novaAccount.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
    res.json({ users: users.map(withLegacyId) });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateUserBalance(req, res, next) {
  try {
    const id = asId(req.params.id);
    const { amount, action, walletType, note } = req.body;
    const amt = Math.abs(Number(amount) || 0);
    if (amt <= 0) return res.status(400).json({ error: 'Amount must be positive.' });

    const account = await prisma.novaAccount.findUnique({ where: { id } });
    if (!account) return res.status(404).json({ error: 'Nova user not found.' });

    const field = walletType === 'cash' ? 'cashBalance' : 'balance';
    const current = Number(account[field]) || 0;
    const nextVal = action === 'subtract' ? Math.max(0, current - amt) : current + amt;

    const updated = await prisma.novaAccount.update({
      where: { id },
      data: { [field]: nextVal },
    });

    const config = await getOrCreateNovaConfig();
    const admTxHash = `ADM-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: action === 'subtract' ? 'admin_debit' : 'admin_credit',
        amount: amt,
        currency: walletType === 'cash' ? 'USD' : 'NVX',
        usdValue: walletType === 'cash' ? amt : amt * (config.coinValueUsd || 0.1),
        status: 'completed',
        source: 'Admin Treasury',
        destination: account.walletAddress,
        txHash: admTxHash,
        note: note || `Admin ${action === 'subtract' ? 'deducted' : 'credited'} ${amt} ${walletType === 'cash' ? 'USD' : 'NVX'}`,
      },
    });

    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: admTxHash,
        category: action === 'subtract' ? 'admin_debit' : 'admin_credit',
        module: 'admin',
        title: `Admin ${action === 'subtract' ? 'Debit' : 'Credit'} (${amt} ${walletType === 'cash' ? 'USD' : 'NVX'})`,
        amount: amt,
        currency: walletType === 'cash' ? 'USD' : 'NVX',
        status: 'completed',
        paymentMethod: 'admin_treasury',
        walletType: 'nexora',
        sourceWallet: 'Admin Treasury',
        destinationWallet: account.walletAddress,
        userEmail: account.email,
        novaAccountId: account.id,
        onChainTxHash: admTxHash,
        note: note || `Admin balance adjustment`,
        meta: { popupEligible: false, suppressPopup: true },
      },
      { admin: false, broadcastPopup: false, emails: [account.email], novaAccountIds: [account.id] }
    );

    emitToNovaAccount(account.id, 'nova:balance-updated', { balance: updated.balance });
    res.json({ user: withLegacyId(updated), transactionReceipt });
  } catch (err) {
    next(err);
  }
}

async function adminToggleUserWallet(req, res, next) {
  try {
    const id = asId(req.params.id);
    const account = await prisma.novaAccount.findUnique({ where: { id } });
    if (!account) return res.status(404).json({ error: 'Nova user not found.' });
    const updated = await prisma.novaAccount.update({
      where: { id },
      data: { isWalletActive: !account.isWalletActive },
    });
    res.json({ user: withLegacyId(updated), isWalletActive: updated.isWalletActive });
  } catch (err) {
    next(err);
  }
}

async function adminToggleUserAdRewardsVisibility(req, res, next) {
  try {
    const id = asId(req.params.id);
    const account = await prisma.novaAccount.findUnique({ where: { id } });
    if (!account) return res.status(404).json({ error: 'Nova user not found.' });
    const currentVisible = account.showAdRewardsBox !== false;
    const nextVisible =
      req.body && req.body.showAdRewardsBox !== undefined
        ? Boolean(req.body.showAdRewardsBox)
        : !currentVisible;
    const updated = await prisma.novaAccount.update({
      where: { id },
      data: { showAdRewardsBox: nextVisible },
    });
    res.json({
      ok: true,
      user: withLegacyId(updated),
      showAdRewardsBox: updated.showAdRewardsBox !== false,
    });
  } catch (err) {
    next(err);
  }
}

async function adminTransfer(req, res, next) {
  try {
    const { accountId, email, amount, currency = 'NVX', direction = 'credit', note } = req.body;
    const amt = Math.abs(Number(amount) || 0);
    if (amt <= 0) return res.status(400).json({ error: 'Amount must be positive.' });

    const account = accountId
      ? await prisma.novaAccount.findUnique({ where: { id: asId(accountId) } })
      : await prisma.novaAccount.findUnique({ where: { email: String(email || '').trim().toLowerCase() } });

    if (!account) return res.status(404).json({ error: 'Nova account not found.' });

    const field = currency === 'USD' ? 'cashBalance' : 'balance';
    const current = Number(account[field]) || 0;
    const nextVal = direction === 'debit' ? Math.max(0, current - amt) : current + amt;

    const updated = await prisma.novaAccount.update({ where: { id: account.id }, data: { [field]: nextVal } });
    const config = await getOrCreateNovaConfig();

    const isManualCredit = direction !== 'debit';
    const manualSender = {
      name: req.admin?.username || req.user?.name || 'Platform Admin',
      email: req.admin?.email || req.user?.email || 'admin@delicious-sheri',
      walletAddress: 'Admin Control Hub',
    };
    const manualRecipient = {
      id: account.id,
      name: account.name || account.email,
      email: account.email,
      walletAddress: account.walletAddress,
    };

    const tx = await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: direction === 'debit' ? 'admin_debit' : 'manual_payment',
        amount: amt,
        currency,
        usdValue: currency === 'USD' ? amt : amt * (config.coinValueUsd || 0.1),
        status: 'completed',
        recipient: account.email,
        source: manualSender.name,
        destination: account.walletAddress,
        txHash: `TRN-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
        note: note || (isManualCredit ? `Direct manual transfer from ${manualSender.name} to ${manualRecipient.name}` : `Admin debit (${amt} ${currency})`),
        meta: {
          isManualPayment: isManualCredit,
          popupEligible: false,
          suppressPopup: true,
          sender: manualSender,
          recipient: manualRecipient,
        },
      },
    });

    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: tx.txHash,
        category: isManualCredit ? 'manual_payment' : 'admin_debit',
        module: 'admin',
        title: isManualCredit ? `Direct Payment (${amt} ${currency})` : `Admin Debit (${amt} ${currency})`,
        amount: amt,
        currency,
        status: 'completed',
        paymentMethod: 'manual_transfer',
        walletType: 'nexora',
        sourceWallet: manualSender.walletAddress,
        destinationWallet: account.walletAddress,
        userEmail: account.email,
        novaAccountId: account.id,
        onChainTxHash: tx.txHash,
        note: tx.note,
        meta: {
          isManualPayment: isManualCredit,
          popupEligible: false,
          suppressPopup: true,
          parentTxRef: tx.txHash,
          sender: manualSender,
          recipient: manualRecipient,
        },
      },
      {
        admin: false,
        broadcastPopup: false,
        emails: [account.email],
        novaAccountIds: [account.id],
      }
    );

    res.json({ user: withLegacyId(updated), transaction: withLegacyId(tx), transactionReceipt });
  } catch (err) {
    next(err);
  }
}

async function adminGetConfig(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    res.json({ config: formatPublicConfig(config) });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateConfig(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const b = req.body || {};
    const data = {};

    if (b.coinValueUsd !== undefined) data.coinValueUsd = Math.max(0.0001, Number(b.coinValueUsd));
    if (b.coinValue !== undefined && b.coinValueUsd === undefined) data.coinValueUsd = Math.max(0.0001, Number(b.coinValue));
    if (b.hubBrand !== undefined) data.hubBrand = String(b.hubBrand || 'NexVora').trim().slice(0, 48) || 'NexVora';
    if (b.coinValuePkr !== undefined) data.coinValuePkr = Math.max(0.01, Number(b.coinValuePkr));
    if (b.miningRatePerMin !== undefined) data.miningRatePerMin = Math.max(0, Number(b.miningRatePerMin));
    if (b.miningRate !== undefined && b.miningRatePerMin === undefined) data.miningRatePerMin = Math.max(0, Number(b.miningRate));
    if (b.adBoostMultiplier !== undefined) data.adBoostMultiplier = Math.max(1, Number(b.adBoostMultiplier));
    if (b.singleAdTierMultiplier !== undefined) data.singleAdTierMultiplier = Math.max(1, Number(b.singleAdTierMultiplier));
    if (b.dualAdTierMultiplier !== undefined) data.dualAdTierMultiplier = Math.max(1, Number(b.dualAdTierMultiplier));
    if (b.maxMiningMultiplier !== undefined) data.maxMiningMultiplier = Math.max(1, Number(b.maxMiningMultiplier));
    if (b.maxMiningRatePerMin !== undefined) data.maxMiningRatePerMin = Math.max(0, Number(b.maxMiningRatePerMin));
    if (b.adShareSpeedWeight !== undefined) data.adShareSpeedWeight = Math.min(100, Math.max(0, Number(b.adShareSpeedWeight)));
    if (b.bumpOnboardingVersion === true) {
      data.onboardingVersion = (Number(config.onboardingVersion) || 1) + 1;
    } else if (b.onboardingVersion !== undefined) {
      data.onboardingVersion = Math.max(1, Math.round(Number(b.onboardingVersion)));
    }
    if (b.adCostPerMinuteUsd !== undefined) data.adCostPerMinuteUsd = Math.max(0, Number(b.adCostPerMinuteUsd));
    if (b.adUserSharePercent !== undefined) data.adUserSharePercent = Math.min(100, Math.max(0, Number(b.adUserSharePercent)));
    if (b.estimatedSessionMinutes !== undefined) data.estimatedSessionMinutes = Math.max(1, Math.round(Number(b.estimatedSessionMinutes)));
    if (b.maxBackgroundHours !== undefined) data.maxBackgroundHours = Math.max(1, Number(b.maxBackgroundHours));
    if (b.minWithdrawal !== undefined) data.minWithdrawal = Math.max(0, Number(b.minWithdrawal));
    if (b.autoWithdrawLimit !== undefined) data.autoWithdrawLimit = Math.max(0, Number(b.autoWithdrawLimit));
    if (b.withdrawFee !== undefined) data.withdrawFee = Math.max(0, Number(b.withdrawFee));
    if (b.basicMiningEnabled !== undefined) data.basicMiningEnabled = Boolean(b.basicMiningEnabled);
    if (b.adMiningEnabled !== undefined) data.adMiningEnabled = Boolean(b.adMiningEnabled);
    if (b.features?.basicMining !== undefined && b.basicMiningEnabled === undefined) data.basicMiningEnabled = Boolean(b.features.basicMining);
    if (Array.isArray(b.adNetworksConfig)) {
      data.adNetworksConfig = b.adNetworksConfig.map((n) => ({
        id: String(n.id || n.key || n.name || 'custom').toLowerCase().replace(/\s+/g, '-'),
        name: String(n.name || 'Custom Network').trim(),
        key: String(n.key || n.id || 'custom').trim().toLowerCase(),
        enabled: n.enabled !== false,
        customUrl: enforceHttpsUrl(n.customUrl) || '',
        defaultScript: upgradeAdHtmlToHttps(n.defaultScript) || '',
        position: String(n.position || 'middle'),
        notes: String(n.notes || ''),
      }));
    }
    if (b.entryPopupEnabled !== undefined) data.entryPopupEnabled = Boolean(b.entryPopupEnabled);
    if (b.entryPopupTitle !== undefined) data.entryPopupTitle = String(b.entryPopupTitle).trim();
    if (b.entryPopupMessage !== undefined) data.entryPopupMessage = String(b.entryPopupMessage).trim();
    if (b.entryPopupAllowAdToggle !== undefined) data.entryPopupAllowAdToggle = Boolean(b.entryPopupAllowAdToggle);
    if (b.entryPopupCtaLabel !== undefined) data.entryPopupCtaLabel = String(b.entryPopupCtaLabel).trim();
    if (b.bumpEntryPopupVersion === true) {
      data.entryPopupVersion = (Number(config.entryPopupVersion) || 1) + 1;
    } else if (b.entryPopupVersion !== undefined) {
      data.entryPopupVersion = Math.max(1, Math.round(Number(b.entryPopupVersion)));
    }

    const updated = await prisma.novaConfig.update({ where: { id: config.id }, data });
    res.json({ config: formatPublicConfig(updated) });
  } catch (err) {
    next(err);
  }
}

async function adminManageAdRevenue(req, res, next) {
  try {
    const { action, amountUsd, mode = 'all_ad_miners', accountId, note } = req.body;
    const amtUsd = Number(amountUsd);
    if (!amtUsd || amtUsd <= 0) return res.status(400).json({ error: 'Amount (USD) must be positive.' });

    const config = await getOrCreateNovaConfig();
    if ((config.platformAdRevenueUsd || 0) < amtUsd) {
      return res.status(400).json({ error: `Available ad pool is only $${(config.platformAdRevenueUsd || 0).toFixed(4)}.` });
    }

    const coinUsd = Math.max(0.0001, config.coinValueUsd || 0.1);

    if (action === 'retain') {
      const updatedConfig = await prisma.novaConfig.update({
        where: { id: config.id },
        data: {
          platformAdRevenueUsd: { decrement: amtUsd },
          platformAdRetainedUsd: { increment: amtUsd },
        },
      });

      const tx = await prisma.novaTransaction.create({
        data: {
          type: 'ad_retain',
          amount: amtUsd,
          currency: 'USD',
          usdValue: amtUsd,
          status: 'completed',
          source: 'Ad Revenue Pool',
          destination: 'Platform Treasury',
          txHash: `RET-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
          note: note || `Retained $${amtUsd.toFixed(4)} ad revenue to platform treasury`,
        },
      });

      return res.json({ config: formatPublicConfig(updatedConfig), transaction: withLegacyId(tx) });
    }

    if (action === 'distribute') {
      let recipients = [];
      if (mode === 'single_user' && accountId) {
        const one = await prisma.novaAccount.findUnique({ where: { id: asId(accountId) } });
        if (!one) return res.status(404).json({ error: 'Selected user not found.' });
        recipients = [{ account: one, shareUsd: amtUsd }];
      } else {
        const adMiners = await prisma.novaAccount.findMany({
          where: { OR: [{ adMiningOptIn: true }, { adRevenueGeneratedUsd: { gt: 0 } }] },
        });
        const poolUsers = adMiners.length > 0 ? adMiners : await prisma.novaAccount.findMany({ take: 50 });
        if (poolUsers.length === 0) {
          return res.status(400).json({ error: 'No Nova users exist yet to receive distribution.' });
        }
        const totalGen = poolUsers.reduce((s, u) => s + (u.adRevenueGeneratedUsd || 0), 0);
        recipients = poolUsers.map((u) => ({
          account: u,
          shareUsd: totalGen > 0 ? amtUsd * ((u.adRevenueGeneratedUsd || 0) / totalGen) : amtUsd / poolUsers.length,
        }));
      }

      const updatedConfig = await prisma.novaConfig.update({
        where: { id: config.id },
        data: {
          platformAdRevenueUsd: { decrement: amtUsd },
          platformAdDistributedUsd: { increment: amtUsd },
        },
      });

      for (const item of recipients) {
        if (item.shareUsd <= 0) continue;
        const nvxCredit = item.shareUsd / coinUsd;
        await prisma.novaAccount.update({
          where: { id: item.account.id },
          data: {
            balance: { increment: nvxCredit },
            adEarningsNvx: { increment: nvxCredit },
          },
        });
        await prisma.novaTransaction.create({
          data: {
            accountId: item.account.id,
            accountEmail: item.account.email,
            accountName: item.account.name,
            type: 'ad_payout',
            amount: Number(nvxCredit.toFixed(6)),
            currency: 'NVX',
            usdValue: Number(item.shareUsd.toFixed(4)),
            status: 'completed',
            source: 'Ad Revenue Pool',
            destination: item.account.walletAddress,
            txHash: `ADPAY-${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
            note: note || `Admin distributed ad payout ($${item.shareUsd.toFixed(4)} → ${nvxCredit.toFixed(4)} NVX)`,
          },
        });
      }

      return res.json({
        config: formatPublicConfig(updatedConfig),
        distributedToCount: recipients.length,
        amountUsd: amtUsd,
      });
    }

    return res.status(400).json({ error: 'Invalid action. Use "distribute" or "retain".' });
  } catch (err) {
    next(err);
  }
}

async function adminGetSessions(req, res, next) {
  try {
    const sessions = await prisma.novaMiningSession.findMany({
      where: { isActive: true },
      orderBy: { lastSyncedAt: 'desc' },
    });
    const accounts = await prisma.novaAccount.findMany({
      where: { id: { in: sessions.map((s) => s.accountId) } },
    });
    const byId = new Map(accounts.map((a) => [a.id, a]));
    res.json({
      sessions: sessions.map((s) => ({
        ...withLegacyId(s),
        user: byId.get(s.accountId) ? withLegacyId(byId.get(s.accountId)) : null,
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function adminToggleGlobalMining(req, res, next) {
  try {
    const { action } = req.body;
    const config = await getOrCreateNovaConfig();
    if (action === 'start') {
      await prisma.novaConfig.update({ where: { id: config.id }, data: { basicMiningEnabled: true } });
      return res.json({ message: 'Global mining enabled' });
    }
    await prisma.novaConfig.update({ where: { id: config.id }, data: { basicMiningEnabled: false } });
    await prisma.novaMiningSession.updateMany({
      where: { isActive: true },
      data: { isActive: false, endTime: new Date() },
    });
    res.json({ message: 'Global mining disabled and active nodes stopped' });
  } catch (err) {
    next(err);
  }
}

async function adminTerminateSession(req, res, next) {
  try {
    const id = asId(req.params.id);
    const session = await prisma.novaMiningSession.findUnique({ where: { id } });
    if (session?.isActive) {
      await settleSessionEarnings(session.accountId);
    }
    await prisma.novaMiningSession.update({ where: { id }, data: { isActive: false, endTime: new Date() } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

function buildExplorerTxUrl(txHash, config) {
  const hash = String(txHash || '').trim();
  if (!hash || !isRealEvmTxHash(hash)) return '';
  const base = resolveMainnetPayoutConfig(config).explorerUrl;
  return `${base}/tx/${encodeURIComponent(hash)}`;
}

async function quoteTrade(req, res, next) {
  try {
    const { direction = 'buy', amount = 0, currency = 'NVX' } = req.body || {};
    const num = Number(amount);
    if (!num || Number.isNaN(num) || num <= 0) {
      return res.status(400).json({ error: 'Enter an amount greater than 0.' });
    }
    const config = await getOrCreateNovaConfig();
    const priceUsd = Math.max(0.0001, Number(config.coinValueUsd) || 0.1);
    const pricePkr = Math.max(0.01, Number(config.coinValuePkr) || 28);
    const maxSupply = Number(DEFAULT_COIN_METADATA.totalSupply || 10000000);

    const agg = await prisma.novaAccount.aggregate({ _sum: { balance: true } }).catch(() => ({ _sum: { balance: 0 } }));
    const circulatingSupply = Number(agg?._sum?.balance || 0);
    const remainingSupply = Math.max(0, maxSupply - circulatingSupply);

    let nvxAmount = num;
    if (direction === 'buy' && String(currency).toUpperCase() === 'USD') {
      nvxAmount = num / priceUsd;
    } else if (direction === 'buy' && String(currency).toUpperCase() === 'PKR') {
      nvxAmount = num / pricePkr;
    }

    const totalUsd = Number((nvxAmount * priceUsd).toFixed(4));
    const totalPkr = Number((nvxAmount * pricePkr).toFixed(2));

    res.json({
      ok: true,
      direction: direction === 'sell' ? 'sell' : 'buy',
      nvxAmount: Number(nvxAmount.toFixed(6)),
      priceUsd,
      pricePkr,
      totalUsd,
      totalPkr,
      maxSupply,
      circulatingSupply: Number(circulatingSupply.toFixed(4)),
      remainingSupply: Number(remainingSupply.toFixed(4)),
    });
  } catch (err) {
    next(err);
  }
}

async function executeTrade(req, res, next) {
  try {
    const {
      direction = 'buy',
      nvxAmount: rawNvx,
      paymentMethod = 'metamask',
      walletAddress = '',
      onChainTxHash = '',
    } = req.body || {};

    const nvxAmount = Number(rawNvx);
    if (!nvxAmount || Number.isNaN(nvxAmount) || nvxAmount <= 0) {
      return res.status(400).json({ error: 'Enter a valid NVX amount greater than 0.' });
    }

    const config = await getOrCreateNovaConfig();
    const priceUsd = Math.max(0.0001, Number(config.coinValueUsd) || 0.1);
    const pricePkr = Math.max(0.01, Number(config.coinValuePkr) || 28);
    const totalUsd = Number((nvxAmount * priceUsd).toFixed(4));
    const totalPkr = Number((nvxAmount * pricePkr).toFixed(2));
    const maxSupply = Number(DEFAULT_COIN_METADATA.totalSupply || 10000000);
    const account = req.novaAccount;

    if (direction === 'buy') {
      const agg = await prisma.novaAccount.aggregate({ _sum: { balance: true } }).catch(() => ({ _sum: { balance: 0 } }));
      const circulating = Number(agg?._sum?.balance || 0);
      if (circulating + nvxAmount > maxSupply) {
        return res.status(400).json({ error: `Purchase exceeds remaining supply cap (${maxSupply.toLocaleString()} NVX max supply).` });
      }

      const cleanHash = String(onChainTxHash || '').trim();
      const txHash = cleanHash || `BUY-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
      const isCashWalletPay = paymentMethod === 'cash_balance';

      if (isCashWalletPay) {
        if (Number(account.cashBalance || 0) < totalUsd) {
          return res.status(400).json({ error: `Insufficient USD cash balance ($${Number(account.cashBalance || 0).toFixed(2)} available, $${totalUsd.toFixed(2)} required).` });
        }
        await prisma.novaAccount.update({
          where: { id: account.id },
          data: {
            cashBalance: { decrement: totalUsd },
            balance: { increment: nvxAmount },
          },
        });
      }

      const status = isCashWalletPay ? 'completed' : 'pending';
      const tx = await prisma.novaTransaction.create({
        data: {
          accountId: account.id,
          accountEmail: account.email,
          accountName: account.name,
          type: isCashWalletPay ? 'buy' : 'deposit',
          amount: nvxAmount,
          currency: 'NVX',
          usdValue: totalUsd,
          status,
          source: walletAddress || (isCashWalletPay ? 'USD Cash Balance' : paymentMethod),
          destination: account.walletAddress,
          txHash,
          note: isCashWalletPay
            ? `Instant Buy ${nvxAmount} NVX at $${priceUsd}/NVX ($${totalUsd} / Rs ${totalPkr})`
            : `Buy/Deposit ${nvxAmount} NVX via ${paymentMethod} ($${totalUsd} / Rs ${totalPkr}) — awaiting admin verification`,
        },
      });

      emitToAdmin('nova:session-updated', { type: 'deposit', accountId: account.id, txHash });
      return res.status(201).json({
        ok: true,
        direction: 'buy',
        status,
        transaction: { ...withLegacyId(tx), explorerTxUrl: buildExplorerTxUrl(txHash, config) },
        message: isCashWalletPay
          ? `Purchased ${nvxAmount} NVX instantly! Balance synced.`
          : `Buy order for ${nvxAmount} NVX submitted to Admin Deposit Queue with hash ${txHash}.`,
      });
    }

    // Sell NVX
    if (Number(account.balance || 0) < nvxAmount) {
      return res.status(400).json({ error: `Insufficient NVX balance (${Number(account.balance || 0).toFixed(4)} NVX available).` });
    }

    const txHash = String(onChainTxHash || '').trim() || `SELL-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    const settleToCash = paymentMethod === 'cash_balance';

    await prisma.novaAccount.update({
      where: { id: account.id },
      data: {
        balance: { decrement: nvxAmount },
        ...(settleToCash ? { cashBalance: { increment: totalUsd } } : {}),
      },
    });

    const status = settleToCash ? 'completed' : 'pending';
    const tx = await prisma.novaTransaction.create({
      data: {
        accountId: account.id,
        accountEmail: account.email,
        accountName: account.name,
        type: settleToCash ? 'sell' : 'withdraw',
        amount: nvxAmount,
        currency: 'NVX',
        usdValue: totalUsd,
        status,
        source: account.walletAddress,
        destination: walletAddress || (settleToCash ? 'USD Cash Balance' : 'External Payout'),
        recipient: walletAddress || undefined,
        txHash,
        note: settleToCash
          ? `Instant Sell ${nvxAmount} NVX at $${priceUsd}/NVX -> +$${totalUsd} USD`
          : `Sell/Withdraw ${nvxAmount} NVX ($${totalUsd} / Rs ${totalPkr}) to ${walletAddress || 'External Wallet'}`,
      },
    });

    emitToAdmin('nova:session-updated', { type: 'withdraw', accountId: account.id, txHash });
    return res.status(201).json({
      ok: true,
      direction: 'sell',
      status,
      transaction: { ...withLegacyId(tx), explorerTxUrl: buildExplorerTxUrl(txHash, config) },
      message: settleToCash
        ? `Sold ${nvxAmount} NVX for $${totalUsd} USD!`
        : `Sell/payout request for ${nvxAmount} NVX queued for Admin processing (${txHash}).`,
    });
  } catch (err) {
    next(err);
  }
}

async function adminGetLedger(req, res, next) {
  try {
    const { type, status, search, limit = 150 } = req.query;
    const where = {};
    if (type && type !== 'all') where.type = String(type);
    if (status && status !== 'all') where.status = String(status);
    const [config, rawRows] = await Promise.all([
      getOrCreateNovaConfig(),
      prisma.novaTransaction.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: Math.min(500, Number(limit) || 150),
      }),
    ]);
    let rows = rawRows;
    if (search) {
      const q = String(search).toLowerCase();
      rows = rows.filter(
        (r) =>
          (r.accountEmail || '').toLowerCase().includes(q) ||
          (r.accountName || '').toLowerCase().includes(q) ||
          (r.txHash || '').toLowerCase().includes(q) ||
          (r.note || '').toLowerCase().includes(q)
      );
    }
    res.json({
      explorerUrl: config.explorerUrl || DEFAULT_COIN_METADATA.explorerUrl,
      transactions: rows.map((r) => ({
        ...withLegacyId(r),
        explorerTxUrl: buildExplorerTxUrl(r.txHash, config),
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function adminListWithdrawals(req, res, next) {
  try {
    const [config, rows] = await Promise.all([
      getOrCreateNovaConfig(),
      prisma.novaTransaction.findMany({
        where: { type: 'withdraw' },
        orderBy: { createdAt: 'desc' },
        take: 120,
      }),
    ]);
    const autoWithdrawLimit =
      config.autoWithdrawLimit !== undefined && config.autoWithdrawLimit !== null
        ? Math.max(0, Number(config.autoWithdrawLimit))
        : 100;
    res.json({
      explorerUrl: resolveMainnetPayoutConfig(config).explorerUrl,
      autoWithdrawLimit,
      treasuryStatus: getTreasuryPayoutStatus(config),
      withdrawals: rows.map((r) => {
        const realHash = isRealEvmTxHash(r.txHash);
        const meta = r.meta && typeof r.meta === 'object' ? r.meta : {};
        return {
          ...withLegacyId(r),
          isRealOnChainHash: realHash,
          explorerTxUrl: realHash ? buildExplorerTxUrl(r.txHash, config) : '',
          onChainError: meta.failedReason || meta.lastApprovalError || null,
          onChainBlockNumber: meta.blockNumber || null,
          autoProcessed: Boolean(meta.autoProcessed),
          user: { name: r.accountName, email: r.accountEmail },
        };
      }),
    });
  } catch (err) {
    next(err);
  }
}

async function adminHandleWithdrawal(req, res, next) {
  try {
    const id = asId(req.params.id);
    const { status, txHash: overrideHash } = req.body;
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx) return res.status(404).json({ error: 'Withdrawal not found.' });
    if (tx.status !== 'pending' && tx.status !== 'pending_approval') {
      return res.status(400).json({ error: `This withdrawal was already ${tx.status}.` });
    }

    const config = await getOrCreateNovaConfig();
    const prevMeta = tx.meta && typeof tx.meta === 'object' ? tx.meta : {};

    // Reject & refund user balance cleanly
    if (status === 'rejected') {
      const updated = await prisma.novaTransaction.update({
        where: { id },
        data: {
          status: 'rejected',
          note: `${tx.note || 'Withdrawal'} — Rejected & refunded by admin`,
          meta: { ...prevMeta, refunded: true, rejectedAt: new Date().toISOString() },
        },
      });
      if (tx.accountId) {
        await prisma.novaAccount.update({
          where: { id: tx.accountId },
          data: { balance: { increment: tx.amount } },
        });
      }
      emitToAdmin('nova:session-updated', { type: 'withdrawal', id: updated.id, status: 'rejected' });
      return res.json({
        ok: true,
        withdrawal: { ...withLegacyId(updated), explorerTxUrl: '' },
      });
    }

    // Approve: use admin-supplied verified 0x hash OR automatically broadcast on NexVora Mainnet
    const cleanOverride = String(overrideHash || '').trim();
    const destAddr = String(tx.recipient || prevMeta.destinationAddress || tx.destination || '').trim();
    let finalHash = '';
    let nextStatus = 'confirmed';
    let onChainMeta = { ...prevMeta, approvedByAdmin: true, approvedAt: new Date().toISOString() };

    if (cleanOverride) {
      if (!isRealEvmTxHash(cleanOverride)) {
        return res.status(400).json({
          error: 'Provided TX hash must be a valid 66-character 0x EVM transaction hash (or leave blank to auto-broadcast on-chain).',
        });
      }
      finalHash = cleanOverride;
      onChainMeta = {
        ...onChainMeta,
        onChain: true,
        manualHashVerified: true,
        explorerTxUrl: buildExplorerTxUrl(finalHash, config),
      };
    } else if (ethers.isAddress(destAddr)) {
      try {
        const result = await broadcastNvxOnChainWithdrawal({
          toAddress: destAddr,
          amountNvx: tx.amount,
          novaConfig: config,
        });
        finalHash = result.txHash;
        nextStatus = result.status === 'confirmed' ? 'confirmed' : 'pending';
        onChainMeta = {
          ...onChainMeta,
          onChain: true,
          mode: result.mode,
          chainId: result.chainId,
          contractAddress: result.contractAddress,
          blockNumber: result.blockNumber,
          gasUsed: result.gasUsed,
          explorerTxUrl: result.explorerTxUrl,
          lastApprovalError: null,
        };
      } catch (chainErr) {
        // Record the exact failure reason without falsely marking the withdrawal as approved
        await prisma.novaTransaction.update({
          where: { id },
          data: {
            meta: {
              ...prevMeta,
              lastApprovalError: chainErr.message,
              lastApprovalErrorCode: chainErr.code || 'BROADCAST_FAILED',
              lastAttemptAt: new Date().toISOString(),
            },
          },
        });
        return res.status(Number(chainErr.statusCode || 502)).json({
          ok: false,
          errorCode: chainErr.code || 'BROADCAST_FAILED',
          error: `On-chain broadcast failed: ${chainErr.message}. Withdrawal remains pending so you can retry after fixing RPC/treasury settings or click Reject to refund the user.`,
        });
      }
    } else {
      return res.status(400).json({
        error: 'Destination address is not a valid 0x EVM address; cannot broadcast on-chain.',
      });
    }

    const updated = await prisma.novaTransaction.update({
      where: { id },
      data: {
        status: nextStatus,
        txHash: finalHash,
        note:
          nextStatus === 'confirmed'
            ? `Approved & confirmed on-chain (${tx.amount} NVX -> ${destAddr.slice(0, 6)}...${destAddr.slice(-4)})`
            : `Approved & broadcast on-chain (awaiting block confirmation)`,
        meta: onChainMeta,
      },
    });

    const explorerTxUrl = buildExplorerTxUrl(finalHash, config);
    const transactionReceipt = await recordAndBroadcastTransaction(
      {
        txRef: finalHash,
        category: 'withdrawal',
        module: 'admin',
        title: `Withdrawal Confirmed On-Chain (${tx.amount} ${tx.currency || 'NVX'})`,
        amount: Number(tx.amount || 0),
        currency: tx.currency || 'NVX',
        status: nextStatus === 'confirmed' ? 'completed' : 'pending',
        paymentMethod: 'nexora',
        walletType: 'evm',
        sourceWallet: tx.source || 'NexVora Treasury',
        destinationWallet: destAddr,
        userEmail: tx.accountEmail || undefined,
        novaAccountId: tx.accountId || undefined,
        onChainTxHash: finalHash,
        note: updated.note,
        meta: { popupEligible: false, suppressPopup: true, explorerTxUrl },
      },
      { admin: false, broadcastPopup: false, emails: [tx.accountEmail].filter(Boolean), novaAccountIds: [tx.accountId].filter(Boolean) }
    );

    emitToAdmin('nova:session-updated', { type: 'withdrawal', id: updated.id, status: nextStatus });
    res.json({
      ok: true,
      withdrawal: {
        ...withLegacyId(updated),
        isRealOnChainHash: isRealEvmTxHash(finalHash),
        explorerTxUrl,
      },
      transactionReceipt,
    });
  } catch (err) {
    next(err);
  }
}

async function adminListDeposits(req, res, next) {
  try {
    const [config, rows] = await Promise.all([
      getOrCreateNovaConfig(),
      prisma.novaTransaction.findMany({
        where: { type: 'deposit' },
        orderBy: { createdAt: 'desc' },
        take: 100,
      }),
    ]);
    res.json({
      explorerUrl: config.explorerUrl || DEFAULT_COIN_METADATA.explorerUrl,
      deposits: rows.map((r) => ({
        ...withLegacyId(r),
        explorerTxUrl: buildExplorerTxUrl(r.txHash, config),
        user: { name: r.accountName, email: r.accountEmail },
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function adminHandleDeposit(req, res, next) {
  try {
    const id = asId(req.params.id);
    const { status, txHash: overrideHash } = req.body;
    const tx = await prisma.novaTransaction.findUnique({ where: { id } });
    if (!tx) return res.status(404).json({ error: 'Deposit not found.' });
    if (tx.status !== 'pending') {
      return res.status(400).json({ error: `This deposit was already ${tx.status}.` });
    }

    const config = await getOrCreateNovaConfig();
    const finalHash = String(overrideHash || '').trim() || tx.txHash || `DEP-${tx.id}`;

    let transactionReceipt = null;
    if (status === 'approved' && tx.accountId) {
      await prisma.novaAccount.update({
        where: { id: tx.accountId },
        data: { balance: { increment: tx.amount } },
      });
      transactionReceipt = await recordAndBroadcastTransaction(
        {
          txRef: finalHash,
          category: 'deposit',
          module: 'admin',
          title: `Deposit Approved (+${tx.amount} ${tx.currency || 'NVX'})`,
          amount: Number(tx.amount || 0),
          currency: tx.currency || 'NVX',
          status: 'completed',
          paymentMethod: 'nexora',
          walletType: 'nexora',
          sourceWallet: tx.source || 'External Deposit',
          destinationWallet: tx.destination || 'Nexora Wallet',
          userEmail: tx.accountEmail || undefined,
          novaAccountId: tx.accountId || undefined,
          onChainTxHash: finalHash,
          note: 'Deposit verified and credited to user wallet by admin',
          meta: { popupEligible: false, suppressPopup: true, explorerTxUrl: buildExplorerTxUrl(finalHash, config) },
        },
        { admin: false, broadcastPopup: false, emails: [tx.accountEmail].filter(Boolean), novaAccountIds: [tx.accountId].filter(Boolean) }
      );
    }
    const updated = await prisma.novaTransaction.update({
      where: { id },
      data: {
        status,
        txHash: finalHash,
        note: status === 'approved' ? 'Deposit verified and credited to user wallet by admin' : 'Deposit request rejected by admin',
      },
    });
    emitToAdmin('nova:session-updated', { type: 'deposit', id: updated.id, status });
    res.json({
      deposit: { ...withLegacyId(updated), explorerTxUrl: buildExplorerTxUrl(finalHash, config) },
      transactionReceipt,
    });
  } catch (err) {
    next(err);
  }
}

async function adminListProducts(req, res, next) {
  try {
    await getOrCreateNovaConfig();
    const products = await prisma.novaHardwareProduct.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ products: products.map(withLegacyId) });
  } catch (err) {
    next(err);
  }
}

async function adminAddProduct(req, res, next) {
  try {
    const { name, description, price, hashrate, imageUrl } = req.body;
    const product = await prisma.novaHardwareProduct.create({
      data: {
        name,
        description: description || '',
        price: Number(price) || 0,
        hashrate: String(hashrate || '1.0'),
        hashrateVal: parseFloat(hashrate) || 1.0,
        imageUrl: imageUrl || null,
        isActive: true,
      },
    });
    res.status(201).json({ product: withLegacyId(product) });
  } catch (err) {
    next(err);
  }
}

async function adminDeleteProduct(req, res, next) {
  try {
    await prisma.novaHardwareProduct.delete({ where: { id: asId(req.params.id) } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function adminListAds(req, res, next) {
  try {
    await getOrCreateNovaConfig();
    const ads = await prisma.novaAd.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ ads: ads.map(formatAdSafe) });
  } catch (err) {
    next(err);
  }
}

function isDirectOfferUrl(raw) {
  const s = String(raw || '').trim();
  if (!/^https?:\/\/\S+$/i.test(s)) return false;
  if (/\.js(\?.*)?$/i.test(s) || /bicea\.org|invoke\.js|pagead2\.googlesyndication|atoptions/i.test(s)) return false;
  return (
    /\/[0-9]{1,3}\/[a-f0-9]{16,}/i.test(s) ||
    /profitablecpmrate|effectivegatecpm|asiafilm|smartlink|directlink/i.test(s)
  );
}

function resolveAdMediaType(b) {
  const hasVideo = Boolean(b.videoUrl && String(b.videoUrl).trim());
  const hasImage = Boolean(b.imageUrl && String(b.imageUrl).trim());
  const rawCode = String(b.code || '').trim();
  const rawTarget = String(b.targetUrl || '').trim();
  const isPureJsUrl =
    /^https?:\/\/\S+\.js(\?.*)?$/i.test(rawCode) ||
    /bicea\.org|invoke\.js|pagead2\.googlesyndication|highperformanceformat/i.test(rawCode);
  const looksLikeScriptOrHtml =
    /<(script|ins|div|a|img|noscript|object|embed|style)\b|atOptions|document\.write|adsbygoogle/i.test(rawCode) || isPureJsUrl;
  const looksLikeIframeTag = /<iframe\b/i.test(rawCode);
  const directOffer = isDirectOfferUrl(rawCode);
  const looksLikeEmbedUrl = /^https?:\/\/\S+$/i.test(rawCode) && !isPureJsUrl && !directOffer;

  if (b.mediaType === 'video' && hasVideo) return 'video';
  if (b.mediaType === 'image' && hasImage) return 'image';
  if (hasVideo) return 'video';
  if (hasImage) return 'image';
  if (directOffer) return 'text';
  if (b.mediaType === 'iframe' && (looksLikeIframeTag || looksLikeEmbedUrl || rawTarget)) return 'iframe';
  if (looksLikeScriptOrHtml) return 'script';
  if (looksLikeIframeTag || looksLikeEmbedUrl) return 'iframe';
  if (b.mediaType === 'script' || b.mediaType === 'iframe') return b.mediaType;
  if (b.mediaType === 'text' || rawCode) return 'text';
  return 'script';
}

async function adminAddAd(req, res, next) {
  try {
    const b = req.body || {};
    const pages = Array.isArray(b.displayPages)
      ? b.displayPages
      : String(b.displayPages || 'All, Dashboard, Mining, Wallet, StoreMining')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    const ad = await prisma.novaAd.create({
      data: {
        title: b.title || 'Sponsored Ad',
        network: b.network || 'Third-Party Sponsor',
        mediaType: resolveAdMediaType(b),
        imageUrl: enforceHttpsUrl(b.imageUrl),
        videoUrl: enforceHttpsUrl(b.videoUrl),
        targetUrl: enforceHttpsUrl(b.targetUrl),
        code: upgradeAdHtmlToHttps(b.code),
        displayPages: pages,
        position: b.position || 'top',
        cpmRateUsd: Number(b.cpmRateUsd) || 2.5,
        costPerMinUsd: Number(b.costPerMinUsd) || 0.015,
        width: b.width || '100%',
        height: b.height || 'auto',
        isActive: b.isActive ?? true,
      },
    });
    res.status(201).json({ ad: formatAdSafe(ad) });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateAd(req, res, next) {
  try {
    const id = asId(req.params.id);
    const b = req.body || {};
    const data = {};
    if (b.title !== undefined) data.title = b.title;
    if (b.network !== undefined) data.network = b.network;
    if (b.imageUrl !== undefined) data.imageUrl = enforceHttpsUrl(b.imageUrl);
    if (b.videoUrl !== undefined) data.videoUrl = enforceHttpsUrl(b.videoUrl);
    if (b.targetUrl !== undefined) data.targetUrl = enforceHttpsUrl(b.targetUrl);
    if (b.code !== undefined) data.code = upgradeAdHtmlToHttps(b.code);
    if (b.mediaType !== undefined) {
      data.mediaType =
        b.imageUrl !== undefined || b.videoUrl !== undefined || b.code !== undefined
          ? resolveAdMediaType(b)
          : b.mediaType;
    }
    if (b.position !== undefined) data.position = b.position;
    if (b.cpmRateUsd !== undefined) data.cpmRateUsd = Number(b.cpmRateUsd);
    if (b.costPerMinUsd !== undefined) data.costPerMinUsd = Number(b.costPerMinUsd);
    if (b.isActive !== undefined) data.isActive = Boolean(b.isActive);
    if (b.displayPages !== undefined) {
      data.displayPages = Array.isArray(b.displayPages)
        ? b.displayPages
        : String(b.displayPages).split(',').map((s) => s.trim()).filter(Boolean);
    }

    const ad = await prisma.novaAd.update({ where: { id }, data });
    res.json({ ad: formatAdSafe(ad) });
  } catch (err) {
    next(err);
  }
}

async function adminDeleteAd(req, res, next) {
  try {
    await prisma.novaAd.delete({ where: { id: asId(req.params.id) } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function adminListSurveys(req, res, next) {
  try {
    const surveys = await prisma.novaSurvey.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ surveys: surveys.map(withLegacyId) });
  } catch (err) {
    next(err);
  }
}

async function adminAddSurvey(req, res, next) {
  try {
    const { title, description, reward, externalUrl } = req.body;
    const survey = await prisma.novaSurvey.create({
      data: {
        title,
        description: description || '',
        reward: Number(reward) || 0.1,
        externalUrl: externalUrl || null,
        isActive: true,
      },
    });
    res.status(201).json({ survey: withLegacyId(survey) });
  } catch (err) {
    next(err);
  }
}

async function adminDeleteSurvey(req, res, next) {
  try {
    await prisma.novaSurvey.delete({ where: { id: asId(req.params.id) } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function adminGetSurveyResponses(req, res, next) {
  try {
    const surveyId = asId(req.params.surveyId);
    const rows = await prisma.novaSurveyResponse.findMany({
      where: { surveyId },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      responses: rows.map((r) => ({
        ...withLegacyId(r),
        user: { name: r.accountName, email: r.accountEmail },
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function adminAddExternalWallet(req, res, next) {
  try {
    const { name, network, icon } = req.body;
    const config = await getOrCreateNovaConfig();
    const list = Array.isArray(config.externalWallets) ? [...config.externalWallets] : [];
    list.push({ id: `ext-${crypto.randomBytes(4).toString('hex')}`, name, network, icon: icon || 'Wallet', isActive: true });
    await prisma.novaConfig.update({ where: { id: config.id }, data: { externalWallets: list } });
    res.status(201).json({ externalWallets: list });
  } catch (err) {
    next(err);
  }
}

async function adminToggleExternalWallet(req, res, next) {
  try {
    const { id } = req.params;
    const config = await getOrCreateNovaConfig();
    const list = Array.isArray(config.externalWallets) ? [...config.externalWallets] : [];
    const target = list.find((w) => w.id === id);
    if (!target) return res.status(404).json({ error: 'Wallet link not found.' });
    target.isActive = !target.isActive;
    await prisma.novaConfig.update({ where: { id: config.id }, data: { externalWallets: list } });
    res.json({ externalWallets: list });
  } catch (err) {
    next(err);
  }
}

async function adminDeleteExternalWallet(req, res, next) {
  try {
    const { id } = req.params;
    const config = await getOrCreateNovaConfig();
    const list = (Array.isArray(config.externalWallets) ? config.externalWallets : []).filter((w) => w.id !== id);
    await prisma.novaConfig.update({ where: { id: config.id }, data: { externalWallets: list } });
    res.json({ externalWallets: list });
  } catch (err) {
    next(err);
  }
}

async function adminListNotifications(req, res, next) {
  try {
    const notifications = await prisma.novaNotification.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
    res.json({ notifications: notifications.map(withLegacyId) });
  } catch (err) {
    next(err);
  }
}

async function adminCreateNotification(req, res, next) {
  try {
    const { title, message, category = 'update', priority = 'normal', actionLabel, actionUrl, targetEmail, isActive = true } = req.body || {};
    if (!title || !message) return res.status(400).json({ error: 'Title and message are required.' });

    const cleanTarget = targetEmail && String(targetEmail).trim() ? String(targetEmail).trim().toLowerCase() : null;
    const note = await prisma.novaNotification.create({
      data: {
        title: String(title).trim(),
        message: String(message).trim(),
        category,
        priority,
        actionLabel: actionLabel ? String(actionLabel).trim() : null,
        actionUrl: actionUrl ? String(actionUrl).trim() : null,
        targetEmail: cleanTarget,
        isActive: Boolean(isActive),
      },
    });

    if (cleanTarget) {
      const targetAcc = await prisma.novaAccount.findUnique({ where: { email: cleanTarget }, select: { id: true } });
      if (targetAcc) emitToNovaAccount(targetAcc.id, 'nova:notification', withLegacyId(note));
    } else {
      emitAll('nova:notification', withLegacyId(note));
    }

    res.status(201).json({ notification: withLegacyId(note) });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateNotification(req, res, next) {
  try {
    const id = asId(req.params.id);
    const b = req.body || {};
    const data = {};
    if (b.title !== undefined) data.title = b.title;
    if (b.message !== undefined) data.message = b.message;
    if (b.category !== undefined) data.category = b.category;
    if (b.priority !== undefined) data.priority = b.priority;
    if (b.actionLabel !== undefined) data.actionLabel = b.actionLabel;
    if (b.actionUrl !== undefined) data.actionUrl = b.actionUrl;
    if (b.isActive !== undefined) data.isActive = Boolean(b.isActive);
    const updated = await prisma.novaNotification.update({ where: { id }, data });
    res.json({ notification: withLegacyId(updated) });
  } catch (err) {
    next(err);
  }
}

async function adminDeleteNotification(req, res, next) {
  try {
    await prisma.novaNotification.delete({ where: { id: asId(req.params.id) } });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}

async function getStoreCatalog(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const coinValuePkr = Math.max(0.01, Number(config.coinValuePkr) || 28);
    const coinValueUsd = Math.max(0.0001, Number(config.coinValueUsd) || 0.1);
    const products = await prisma.product.findMany({
      where: { isActive: true },
      include: { category: { select: { name: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
      take: 80,
    });
    const enriched = products
      .filter((p) => p.approvalStatus !== 'pending' && p.approvalStatus !== 'rejected')
      .map((p) => ({
        ...withLegacyId(p),
        nvxPrice: Number((Number(p.price || 0) / coinValuePkr).toFixed(4)),
      }));
    res.json({ products: enriched, coinValuePkr, coinValueUsd });
  } catch (err) {
    next(err);
  }
}

async function getMyStoreOrders(req, res, next) {
  try {
    const acc = req.novaAccount;
    const orFilters = [{ guestEmail: acc.email }];
    if (acc.dsUserId) orFilters.push({ userId: acc.dsUserId });
    const dsUser = await prisma.user.findUnique({ where: { email: acc.email } }).catch(() => null);
    if (dsUser?.id && dsUser.id !== acc.dsUserId) orFilters.push({ userId: dsUser.id });

    const orders = await prisma.order.findMany({
      where: { OR: orFilters },
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, slug: true, price: true, stock: true, imageUrl: true, brandType: true } },
          },
        },
        rider: {
          select: {
            id: true,
            fullName: true,
            phone: true,
            bikeNumber: true,
            lastLat: true,
            lastLng: true,
            lastLocationAt: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      orders: orders.map((o) => ({
        ...o,
        trackingHistory: Array.isArray(o.trackingHistory) ? o.trackingHistory : [],
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function createStoreOrderFromNova(req, res, next) {
  try {
    const acc = req.novaAccount;
    const dsUser = acc.dsUserId
      ? { id: acc.dsUserId, email: acc.email }
      : await prisma.user.findUnique({ where: { email: acc.email } }).catch(() => null);
    req.user = { id: dsUser?.id || undefined, email: acc.email, name: acc.name };
    req.body = {
      ...req.body,
      guestName: req.body?.guestName || acc.name,
      guestEmail: req.body?.guestEmail || acc.email,
    };
    const { createOrder } = require('./order.controller');
    return createOrder(req, res, next);
  } catch (err) {
    next(err);
  }
}

async function getCoinMetadata(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    res.json({ metadata: buildCoinMetadataPayload(config) });
  } catch (err) {
    next(err);
  }
}

async function adminUpdateCoinMetadata(req, res, next) {
  try {
    const config = await getOrCreateNovaConfig();
    const b = req.body || {};
    const data = {};
    if (b.tokenName !== undefined || b.coinName !== undefined) data.coinName = String(b.tokenName ?? b.coinName).trim();
    if (b.symbol !== undefined || b.coinSymbol !== undefined) data.coinSymbol = String(b.symbol ?? b.coinSymbol).trim().toUpperCase();
    if (b.decimals !== undefined || b.tokenDecimals !== undefined) data.tokenDecimals = Math.min(18, Math.max(0, Number(b.decimals ?? b.tokenDecimals) || 18));
    if (b.tokenStandard !== undefined) data.tokenStandard = String(b.tokenStandard).trim();
    if (b.contractAddress !== undefined || b.tokenContractAddress !== undefined) {
      data.tokenContractAddress = String(b.contractAddress ?? b.tokenContractAddress).trim();
    }
    if (b.testnetContractAddress !== undefined) data.testnetContractAddress = String(b.testnetContractAddress).trim();
    if (b.networkName !== undefined) data.networkName = String(b.networkName).trim();
    if (b.chainId !== undefined || b.chainIdDecimal !== undefined) {
      const dec = Math.max(1, Number(b.chainId ?? b.chainIdDecimal) || NEXVORA_NETWORK_DEFAULTS.mainnet.chainIdDecimal);
      data.chainIdDecimal = dec;
      data.chainIdHex = `0x${dec.toString(16)}`;
    }
    if (b.chainIdHex !== undefined && String(b.chainIdHex).trim()) {
      const rawHex = String(b.chainIdHex).trim().toLowerCase();
      data.chainIdHex = rawHex.startsWith('0x') ? rawHex : `0x${Number(rawHex).toString(16)}`;
    }
    if (b.rpcUrl !== undefined) data.rpcUrl = String(b.rpcUrl).trim().replace(/\/+$/, '');
    if (b.explorerUrl !== undefined) data.explorerUrl = String(b.explorerUrl).trim().replace(/\/+$/, '');
    if (b.testnetNetworkName !== undefined) data.testnetNetworkName = String(b.testnetNetworkName).trim();
    if (b.testnetChainIdDecimal !== undefined) {
      const tdec = Math.max(1, Number(b.testnetChainIdDecimal) || NEXVORA_NETWORK_DEFAULTS.testnet.chainIdDecimal);
      data.testnetChainIdDecimal = tdec;
      data.testnetChainIdHex = `0x${tdec.toString(16)}`;
    }
    if (b.testnetChainIdHex !== undefined && String(b.testnetChainIdHex).trim()) {
      const rawTestHex = String(b.testnetChainIdHex).trim().toLowerCase();
      data.testnetChainIdHex = rawTestHex.startsWith('0x') ? rawTestHex : `0x${Number(rawTestHex).toString(16)}`;
    }
    if (b.testnetRpcUrl !== undefined) data.testnetRpcUrl = String(b.testnetRpcUrl).trim().replace(/\/+$/, '');
    if (b.testnetExplorerUrl !== undefined) data.testnetExplorerUrl = String(b.testnetExplorerUrl).trim().replace(/\/+$/, '');
    if (b.logoUrl !== undefined) data.logoUrl = String(b.logoUrl).trim();
    if (b.abiJson !== undefined || b.tokenAbiJson !== undefined) {
      const rawAbi = String(b.abiJson ?? b.tokenAbiJson).trim();
      if (rawAbi) {
        JSON.parse(rawAbi); // validate JSON syntax before persisting
        data.tokenAbiJson = rawAbi;
      }
    }
    if (b.merchantNexoraWallet !== undefined) data.merchantNexoraWallet = String(b.merchantNexoraWallet).trim();
    if (b.merchantMetamaskWallet !== undefined) data.merchantMetamaskWallet = String(b.merchantMetamaskWallet).trim();
    if (b.agentAutoFulfill !== undefined) data.agentAutoFulfill = Boolean(b.agentAutoFulfill);
    if (b.agentName !== undefined) data.agentName = String(b.agentName || 'AURA').trim().slice(0, 32) || 'AURA';

    const updated = await prisma.novaConfig.update({ where: { id: config.id }, data });
    res.json({ metadata: buildCoinMetadataPayload(updated) });
  } catch (err) {
    if (err instanceof SyntaxError) {
      return res.status(400).json({ error: 'Token ABI must be valid JSON.' });
    }
    next(err);
  }
}

module.exports = {
  getPublicConfig,
  getPayoutHealth,
  getCoinMetadata,
  adminUpdateCoinMetadata,
  getProfile,
  getMiningSession,
  startMining,
  syncMining,
  updatePermissions,
  toggleAdMining,
  stopMining,
  getUserNotifications,
  markNotificationsRead,
  buyBoost,
  getWallet,
  attachExternalWallet,
  transferFunds,
  depositFunds,
  quoteTrade,
  executeTrade,
  getActiveProducts,
  buyProduct,
  getStoreCatalog,
  getMyStoreOrders,
  createStoreOrderFromNova,
  getPageAds,
  trackAdEvent,
  listSurveys,
  completeSurvey,
  // Admin
  adminOverview,
  adminListUsers,
  adminUpdateUserBalance,
  adminToggleUserWallet,
  adminToggleUserAdRewardsVisibility,
  adminTransfer,
  adminGetConfig,
  adminUpdateConfig,
  adminManageAdRevenue,
  adminGetSessions,
  adminToggleGlobalMining,
  adminTerminateSession,
  adminGetLedger,
  adminListWithdrawals,
  adminHandleWithdrawal,
  adminListDeposits,
  adminHandleDeposit,
  adminListProducts,
  adminAddProduct,
  adminDeleteProduct,
  adminListAds,
  adminAddAd,
  adminUpdateAd,
  adminDeleteAd,
  adminListSurveys,
  adminAddSurvey,
  adminDeleteSurvey,
  adminGetSurveyResponses,
  adminAddExternalWallet,
  adminToggleExternalWallet,
  adminDeleteExternalWallet,
  adminListNotifications,
  adminCreateNotification,
  adminUpdateNotification,
  adminDeleteNotification,
};
