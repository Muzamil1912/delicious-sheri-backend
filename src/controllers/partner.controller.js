const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { signToken, verifyToken } = require('../utils/jwt');
const { ensureVendorNovaAccount } = require('../services/cryptoSettlement');
const { computePrice } = require('../utils/pricing');
const { emitToAdmin, emitToPartner } = require('../realtime');

function sanitizePartner(v) {
  if (!v) return null;
  const { partnerPasswordHash, ...rest } = v;
  return rest;
}

function requirePartner(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '') || req.cookies?.ds_partner_token;
  if (!token) return res.status(401).json({ error: 'Partner authentication required.' });
  try {
    const decoded = verifyToken(token);
    if (decoded.role !== 'partner') return res.status(403).json({ error: 'Not authorized as a partner.' });
    req.partner = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired partner session.' });
  }
}

const registerSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(6),
  phone: z.string().optional(),
  city: z.string().trim().min(2).default('Karachi'),
  partnerRole: z.enum(['seller', 'advertiser', 'both']).default('both'),
  logoUrl: z.string().optional().nullable(),
  preferredWalletType: z.enum(['nexora', 'metamask']).default('nexora'),
  nexoraWalletAddress: z.string().optional().nullable(),
  metamaskWalletAddress: z.string().optional().nullable(),
});

async function registerPartner(req, res, next) {
  try {
    const data = registerSchema.parse(req.body);
    const email = data.email.toLowerCase();

    const existing = await prisma.vendor.findFirst({ where: { partnerEmail: email } });
    if (existing) return res.status(409).json({ error: 'A partner account with this email already exists.' });

    if (data.preferredWalletType === 'metamask' && !/^0x[a-fA-F0-9]{40}$/.test(String(data.metamaskWalletAddress || '').trim())) {
      return res.status(400).json({ error: 'Enter a valid MetaMask wallet address (0x...) or choose Nexora Wallet.' });
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const apiKey = crypto.randomBytes(20).toString('hex');

    let vendor = await prisma.vendor.create({
      data: {
        name: data.name,
        city: data.city,
        logoUrl: data.logoUrl || null,
        apiKey,
        partnerEmail: email,
        partnerPasswordHash: passwordHash,
        partnerPhone: data.phone || null,
        partnerRole: data.partnerRole,
        approvalStatus: 'approved',
        preferredWalletType: data.preferredWalletType,
        nexoraWalletAddress: data.nexoraWalletAddress?.trim() || null,
        metamaskWalletAddress: data.metamaskWalletAddress?.trim() || null,
        settlementMode: 'khata',
        nvxTotalEarned: 0,
        nvxPendingPayout: 0,
        isActive: true,
      },
    });

    const novaAcc = await ensureVendorNovaAccount(prisma, vendor);
    if (!vendor.nexoraWalletAddress && novaAcc?.walletAddress) {
      vendor = await prisma.vendor.update({
        where: { id: vendor.id },
        data: { nexoraWalletAddress: novaAcc.walletAddress },
      });
    }

    const token = signToken({ id: vendor.id, email, name: vendor.name, role: 'partner' }, '7d');
    emitToAdmin('partner:registered', { vendorId: vendor.id, name: vendor.name, role: vendor.partnerRole });
    res.status(201).json({ partner: sanitizePartner(vendor), token });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function loginPartner(req, res, next) {
  try {
    const { email, password } = req.body || {};
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password) return res.status(400).json({ error: 'Email and password are required.' });

    const vendor = await prisma.vendor.findFirst({ where: { partnerEmail: cleanEmail } });
    if (!vendor || !vendor.partnerPasswordHash) {
      return res.status(401).json({ error: 'Invalid partner credentials.' });
    }
    const ok = await bcrypt.compare(String(password), vendor.partnerPasswordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid partner credentials.' });

    const token = signToken({ id: vendor.id, email: cleanEmail, name: vendor.name, role: 'partner' }, '7d');
    res.json({ partner: sanitizePartner(vendor), token });
  } catch (err) {
    next(err);
  }
}

async function getPartnerMe(req, res, next) {
  try {
    const vendor = await prisma.vendor.findUnique({ where: { id: req.partner.id } });
    if (!vendor) return res.status(404).json({ error: 'Partner account not found.' });

    const [products, ads, payouts, novaAcc] = await Promise.all([
      prisma.product.findMany({ where: { vendorId: vendor.id }, orderBy: { createdAt: 'desc' } }),
      prisma.novaAd.findMany({ where: { vendorId: vendor.id }, orderBy: { createdAt: 'desc' } }),
      prisma.thirdPartyOrder.findMany({
        where: { vendorId: vendor.id },
        include: { order: { select: { orderNumber: true, orderStatus: true, total: true, createdAt: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      vendor.partnerEmail
        ? prisma.novaAccount.findUnique({ where: { email: vendor.partnerEmail.toLowerCase() } }).catch(() => null)
        : null,
    ]);

    const totalImpressions = ads.reduce((s, a) => s + Number(a.impressions || 0), 0);
    const totalClicks = ads.reduce((s, a) => s + Number(a.clicks || 0), 0);

    res.json({
      partner: sanitizePartner(vendor),
      nexoraBalance: novaAcc ? Number(novaAcc.balance || 0) : 0,
      analytics: {
        totalProducts: products.length,
        approvedProducts: products.filter((p) => p.approvalStatus !== 'pending' && p.approvalStatus !== 'rejected').length,
        totalAds: ads.length,
        activeAds: ads.filter((a) => a.isActive && a.approvalStatus === 'approved').length,
        totalImpressions,
        totalClicks,
        ctrPercent: totalImpressions > 0 ? Number(((totalClicks / totalImpressions) * 100).toFixed(2)) : 0,
      },
      products,
      ads: ads.map((a) => ({
        ...a,
        ctrPercent: a.impressions > 0 ? Number(((a.clicks / a.impressions) * 100).toFixed(2)) : 0,
      })),
      payouts,
    });
  } catch (err) {
    next(err);
  }
}

async function updatePartnerWallet(req, res, next) {
  try {
    const { preferredWalletType, nexoraWalletAddress, metamaskWalletAddress } = req.body || {};
    if (preferredWalletType === 'metamask' && metamaskWalletAddress && !/^0x[a-fA-F0-9]{40}$/.test(String(metamaskWalletAddress).trim())) {
      return res.status(400).json({ error: 'Invalid MetaMask 0x address.' });
    }
    const updated = await prisma.vendor.update({
      where: { id: req.partner.id },
      data: {
        ...(preferredWalletType ? { preferredWalletType } : {}),
        ...(nexoraWalletAddress !== undefined ? { nexoraWalletAddress: String(nexoraWalletAddress || '').trim() || null } : {}),
        ...(metamaskWalletAddress !== undefined ? { metamaskWalletAddress: String(metamaskWalletAddress || '').trim() || null } : {}),
      },
    });
    res.json({ partner: sanitizePartner(updated) });
  } catch (err) {
    next(err);
  }
}

const partnerProductSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().trim().min(5),
  price: z.coerce.number().positive(),
  costPrice: z.coerce.number().positive().optional(),
  stock: z.coerce.number().int().min(1).default(10),
  imageUrl: z.string().min(1),
  weightGrams: z.coerce.number().int().positive().optional(),
  isReturnable: z.boolean().optional(),
});

async function submitPartnerProduct(req, res, next) {
  try {
    const data = partnerProductSchema.parse(req.body);
    const slugBase = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const slug = `${slugBase}-${crypto.randomBytes(3).toString('hex')}`;
    const costPrice = data.costPrice || Number((data.price * 0.85).toFixed(2));
    const marginAmount = Math.max(0, Number((data.price - costPrice).toFixed(2)));

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        price: data.price,
        costPrice,
        marginAmount,
        imageUrl: data.imageUrl,
        stock: data.stock,
        weightGrams: data.weightGrams || 500,
        isReturnable: Boolean(data.isReturnable),
        brandType: 'general',
        vendorId: req.partner.id,
        submittedByVendorId: req.partner.id,
        approvalStatus: 'pending',
        isActive: false, // Hidden until Admin approves
      },
    });

    emitToAdmin('partner:submission', { type: 'product', productId: product.id, name: product.name, partnerName: req.partner.name });
    res.status(201).json({ product, message: 'Product submitted and awaiting Admin approval.' });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function listPartnerProducts(req, res, next) {
  try {
    const products = await prisma.product.findMany({
      where: { vendorId: req.partner.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ products });
  } catch (err) {
    next(err);
  }
}

async function submitPartnerAd(req, res, next) {
  try {
    const b = req.body || {};
    if (!b.title || !String(b.title).trim()) {
      return res.status(400).json({ error: 'Ad title is required.' });
    }
    const displayPages = Array.isArray(b.displayPages)
      ? b.displayPages
      : String(b.displayPages || 'All').split(',').map((s) => s.trim()).filter(Boolean);

    const ad = await prisma.novaAd.create({
      data: {
        title: String(b.title).trim(),
        network: b.network || req.partner.name || 'Partner Advertiser',
        mediaType: b.mediaType || (b.videoUrl ? 'video' : b.imageUrl ? 'image' : b.code ? 'script' : 'text'),
        imageUrl: b.imageUrl ? String(b.imageUrl).trim() : null,
        videoUrl: b.videoUrl ? String(b.videoUrl).trim() : null,
        targetUrl: b.targetUrl ? String(b.targetUrl).trim() : null,
        code: b.code ? String(b.code).trim() : null,
        displayPages: displayPages.length ? displayPages : ['All'],
        position: b.position || 'top',
        cpmRateUsd: Number(b.cpmRateUsd) || 2.5,
        budgetUsd: Number(b.budgetUsd) || 25,
        vendorId: req.partner.id,
        advertiserName: req.partner.name,
        advertiserEmail: req.partner.email,
        approvalStatus: 'pending',
        isActive: false, // Pending until Admin approves
      },
    });

    emitToAdmin('partner:submission', { type: 'ad', adId: ad.id, title: ad.title, partnerName: req.partner.name });
    res.status(201).json({ ad, message: 'Ad submitted and pending Admin approval.' });
  } catch (err) {
    next(err);
  }
}

async function listPartnerAds(req, res, next) {
  try {
    const ads = await prisma.novaAd.findMany({
      where: { vendorId: req.partner.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      ads: ads.map((a) => ({
        ...a,
        ctrPercent: a.impressions > 0 ? Number(((a.clicks / a.impressions) * 100).toFixed(2)) : 0,
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function listPartnerPayouts(req, res, next) {
  try {
    const [tpOrders, txs] = await Promise.all([
      prisma.thirdPartyOrder.findMany({
        where: { vendorId: req.partner.id },
        include: { order: { select: { orderNumber: true, orderStatus: true, total: true, paymentMethod: true, createdAt: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.platformTransaction.findMany({
        where: { vendorId: req.partner.id },
        orderBy: { createdAt: 'desc' },
        take: 100,
      }),
    ]);
    res.json({ payouts: tpOrders, transactions: txs });
  } catch (err) {
    next(err);
  }
}

// ---------- Admin Review Endpoints ----------
async function adminListPendingSubmissions(req, res, next) {
  try {
    const [partners, products, ads] = await Promise.all([
      prisma.vendor.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.product.findMany({
        where: { vendorId: { not: null } },
        include: { vendor: { select: { id: true, name: true, preferredWalletType: true, nexoraWalletAddress: true, metamaskWalletAddress: true } } },
        orderBy: { createdAt: 'desc' },
        take: 150,
      }),
      prisma.novaAd.findMany({
        where: { OR: [{ vendorId: { not: null } }, { approvalStatus: 'pending' }, { approvalStatus: 'rejected' }] },
        orderBy: { createdAt: 'desc' },
        take: 150,
      }),
    ]);

    res.json({
      partners: partners.map(sanitizePartner),
      products,
      ads: ads.map((a) => ({
        ...a,
        ctrPercent: a.impressions > 0 ? Number(((a.clicks / a.impressions) * 100).toFixed(2)) : 0,
      })),
    });
  } catch (err) {
    next(err);
  }
}

async function adminReviewProduct(req, res, next) {
  try {
    const id = asId(req.params.id);
    const { action, marginAmount, price, rejectionNote } = req.body || {};
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return res.status(404).json({ error: 'Product not found.' });

    const approve = action === 'approve';
    let finalPrice = price != null ? Number(price) : product.price;
    const finalMargin = marginAmount != null ? Number(marginAmount) : product.marginAmount;
    if (approve && product.costPrice != null && marginAmount != null && price == null) {
      finalPrice = computePrice(product.costPrice, finalMargin, product.price);
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        approvalStatus: approve ? 'approved' : 'rejected',
        isActive: approve,
        price: finalPrice,
        marginAmount: finalMargin,
        rejectionNote: approve ? null : (rejectionNote || 'Rejected by Admin'),
      },
    });

    if (updated.vendorId) {
      emitToPartner(updated.vendorId, 'partner:product-reviewed', {
        productId: updated.id,
        status: updated.approvalStatus,
      });
    }

    res.json({ product: updated });
  } catch (err) {
    next(err);
  }
}

async function adminReviewAd(req, res, next) {
  try {
    const id = asId(req.params.id);
    const { action, rejectionNote } = req.body || {};
    const ad = await prisma.novaAd.findUnique({ where: { id } });
    if (!ad) return res.status(404).json({ error: 'Ad not found.' });

    const approve = action === 'approve';
    const updated = await prisma.novaAd.update({
      where: { id },
      data: {
        approvalStatus: approve ? 'approved' : 'rejected',
        isActive: approve,
        rejectionNote: approve ? null : (rejectionNote || 'Rejected by Admin'),
      },
    });

    if (updated.vendorId) {
      emitToPartner(updated.vendorId, 'partner:ad-reviewed', {
        adId: updated.id,
        status: updated.approvalStatus,
      });
    }

    res.json({ ad: updated });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  requirePartner,
  registerPartner,
  loginPartner,
  getPartnerMe,
  updatePartnerWallet,
  submitPartnerProduct,
  listPartnerProducts,
  submitPartnerAd,
  listPartnerAds,
  listPartnerPayouts,
  adminListPendingSubmissions,
  adminReviewProduct,
  adminReviewAd,
};
