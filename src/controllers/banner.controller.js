const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');

// ---------- Public ----------
// Only active banners, in display order — storefront calls this
async function listActiveBanners(req, res, next) {
  try {
    const page = req.query.page ? String(req.query.page) : null;
    const banners = await prisma.banner.findMany({
      where: { isActive: true, ...(page ? { page } : {}) },
      orderBy: { sortOrder: 'asc' },
    });
    res.json({ banners });
  } catch (err) {
    next(err);
  }
}

// ---------- Admin ----------
async function adminListBanners(req, res, next) {
  try {
    const banners = await prisma.banner.findMany({ orderBy: { sortOrder: 'asc' } });
    res.json({ banners });
  } catch (err) {
    next(err);
  }
}

// Flexible validation schema that allows optional titles and extra fields
const bannerSchema = z.object({
  title: z.string().optional().nullable(),
  subtitle: z.string().optional().nullable(),
  ctaLabel: z.string().optional().nullable(),
  ctaLink: z.string().optional().nullable(),
  emoji: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  videoUrl: z.string().optional().nullable(),
  mediaType: z.enum(['text', 'image', 'video']).optional(),
  page: z.string().optional().nullable(),
  platform: z.string().optional().nullable(),
  placement: z.string().optional().nullable(),
  width: z.string().optional().nullable(),
  height: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
  adSlotName: z.string().optional().nullable(),
  adNetwork: z.string().optional().nullable(),
  adLink: z.string().optional().nullable(),
  adSize: z.string().optional().nullable(),
  posX: z.string().optional().nullable(),
  posY: z.string().optional().nullable(),
  destinationUrl: z.string().optional().nullable(),
  adSenseClientId: z.string().optional().nullable(),
  adSenseSlotId: z.string().optional().nullable(),
}).passthrough();

async function createBanner(req, res, next) {
  try {
    const parsedData = bannerSchema.parse(req.body);
    
    // Map data properly so adLink / script codes are saved in title or ctaLink for rendering
    const mediaType = parsedData.mediaType
      || (parsedData.videoUrl ? 'video' : parsedData.imageUrl ? 'image' : 'text');
    const data = {
      title: parsedData.title || parsedData.adSlotName || 'Advertisement',
      subtitle: parsedData.subtitle || parsedData.adNetwork || null,
      ctaLabel: parsedData.ctaLabel || null,
      ctaLink: parsedData.ctaLink || parsedData.destinationUrl || parsedData.adLink || null,
      emoji: parsedData.emoji || '🎉',
      imageUrl: parsedData.imageUrl || null,
      videoUrl: parsedData.videoUrl || null,
      mediaType,
      page: parsedData.page || 'home',
      platform: parsedData.platform || 'customer',
      placement: parsedData.placement || 'top',
      width: parsedData.width || null,
      height: parsedData.height || null,
      isActive: parsedData.isActive ?? true,
      sortOrder: parsedData.sortOrder || 0,
    };

    const banner = await prisma.banner.create({ data });
    res.status(201).json({ banner });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0]?.message || 'Validation error' });
    }
    next(err);
  }
}

async function updateBanner(req, res, next) {
  try {
    const id = asId(req.params.id);
    const parsedData = bannerSchema.partial().parse(req.body);
    
    const data = {};
    if (parsedData.title !== undefined) data.title = parsedData.title;
    if (parsedData.subtitle !== undefined) data.subtitle = parsedData.subtitle;
    if (parsedData.ctaLabel !== undefined) data.ctaLabel = parsedData.ctaLabel;
    if (parsedData.ctaLink !== undefined) data.ctaLink = parsedData.ctaLink;
    if (parsedData.emoji) data.emoji = parsedData.emoji;
    if (parsedData.imageUrl !== undefined) data.imageUrl = parsedData.imageUrl;
    if (parsedData.videoUrl !== undefined) data.videoUrl = parsedData.videoUrl;
    if (parsedData.mediaType !== undefined) data.mediaType = parsedData.mediaType;
    if (parsedData.page !== undefined) data.page = parsedData.page;
    if (parsedData.platform !== undefined) data.platform = parsedData.platform;
    if (parsedData.placement !== undefined) data.placement = parsedData.placement;
    if (parsedData.width !== undefined) data.width = parsedData.width;
    if (parsedData.height !== undefined) data.height = parsedData.height;
    if (parsedData.isActive !== undefined) data.isActive = parsedData.isActive;
    if (parsedData.sortOrder !== undefined) data.sortOrder = parsedData.sortOrder;

    const banner = await prisma.banner.update({ where: { id }, data });
    res.json({ banner });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ error: err.errors[0]?.message || 'Validation error' });
    }
    next(err);
  }
}

async function toggleBanner(req, res, next) {
  try {
    const id = asId(req.params.id);
    const existing = await prisma.banner.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Banner not found.' });
    const banner = await prisma.banner.update({
      where: { id },
      data: { isActive: !existing.isActive },
    });
    res.json({ banner });
  } catch (err) {
    next(err);
  }
}

async function reorderBanners(req, res, next) {
  try {
    const ids = z.array(z.string().min(1)).parse(req.body.ids);
    await Promise.all(ids.map((id, index) => prisma.banner.update({
      where: { id: asId(id) },
      data: { sortOrder: index },
    })));
    const banners = await prisma.banner.findMany({ orderBy: { sortOrder: 'asc' } });
    res.json({ banners });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: 'Provide the banner ids in the new order.' });
    next(err);
  }
}

async function deleteBanner(req, res, next) {
  try {
    const idParam = req.params.id;
    let deleted = null;
    
    try {
      deleted = await prisma.banner.delete({ where: { id: asId(idParam) } });
    } catch (e) {
      deleted = await prisma.banner.delete({ where: { id: idParam } });
    }

    res.json({ ok: true, deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listActiveBanners,
  adminListBanners,
  createBanner,
  updateBanner,
  toggleBanner,
  reorderBanners,
  deleteBanner,
};