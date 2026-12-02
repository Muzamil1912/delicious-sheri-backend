const crypto = require('crypto');
const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { computePrice } = require('../utils/pricing');
const { pullCatalog } = require('../services/supplierCatalog');

const OBJECT_ID_RE = /^[a-f0-9]{24}$/i;

function makeSlug(name, sku) {
  const base = String(name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const skuPart = String(sku || 'sku').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base}-${skuPart}-${Date.now()}-${suffix}`;
}

async function fetchCatalog(req, res, next) {
  try {
    const vendorId = asId(req.params.vendorId);
    const vendor = await prisma.vendor.findUnique({ where: { id: vendorId } });
    if (!vendor) return res.status(404).json({ error: 'Vendor not found.' });

    const patch = {};
    if (req.body?.apiKey) patch.externalApiKey = String(req.body.apiKey);
    if (req.body?.catalogUrl) patch.catalogUrl = String(req.body.catalogUrl);
    if (Object.keys(patch).length) {
      patch.connectionStatus = 'connected';
      await prisma.vendor.update({ where: { id: vendorId }, data: patch });
      Object.assign(vendor, patch);
    }

    const catalog = await pullCatalog(vendor);
    const created = [];
    for (const item of catalog) {
      created.push(await prisma.vendorImportItem.create({
        data: {
          vendorId,
          externalSku: item.sku,
          name: item.name,
          imageUrl: item.imageUrl,
          description: item.description,
          costPrice: item.costPrice,
          status: 'fetched',
        },
      }));
    }
    res.json({ items: created });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ error: err.message });
    next(err);
  }
}

async function listPendingImports(req, res, next) {
  try {
    const vendorId = asId(req.params.vendorId);
    const items = await prisma.vendorImportItem.findMany({
      where: { vendorId, status: 'fetched' },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

const customItemSchema = z.object({
  vendorId: z.string().regex(OBJECT_ID_RE, 'Invalid vendor ID.'),
  name: z.string().min(1),
  externalSku: z.string().optional().default('CUST-SKU'),
  imageUrl: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  costPrice: z.number().min(0),
  shippingCost: z.number().min(0).optional().default(0),
  marginAmount: z.number().optional().default(0),
  customPriceOverride: z.number().positive().optional().nullable(),
  categoryId: z.string().optional().nullable(),
});

const importSchema = z.object({
  itemIds: z.array(z.string().min(1)).optional().default([]),
  customItems: z.array(customItemSchema).optional().default([]),
  marginAmount: z.number().optional().default(0),
  customPriceOverride: z.number().positive().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  shippingCost: z.number().optional().default(0),
}).refine((d) => d.itemIds.length > 0 || d.customItems.length > 0, {
  message: 'Select at least one product to import.',
});

async function importSelected(req, res, next) {
  try {
    const { itemIds, customItems, marginAmount, customPriceOverride, categoryId, shippingCost } = importSchema.parse(req.body);
    const validItemIds = itemIds.filter((id) => OBJECT_ID_RE.test(id));
    const items = validItemIds.length > 0
      ? await prisma.vendorImportItem.findMany({ where: { id: { in: validItemIds }, status: 'fetched' } })
      : [];

    if (items.length === 0 && customItems.length === 0) {
      return res.status(400).json({ error: 'No fetched or custom products matched that selection.' });
    }

    const created = [];
    for (const item of items) {
      const slug = makeSlug(item.name, item.externalSku);
      const base = item.costPrice + (shippingCost || 0);
      const finalPrice = customPriceOverride || computePrice(base, marginAmount, base + marginAmount);
      const product = await prisma.product.create({
        data: {
          name: item.name,
          slug,
          description: item.description || `Imported from vendor catalog (SKU ${item.externalSku}).`,
          price: finalPrice,
          costPrice: item.costPrice,
          dropshipCost: item.costPrice,
          marginAmount,
          imageUrl: item.imageUrl || '📦',
          stock: 20,
          brandType: 'general',
          vendorId: item.vendorId,
          externalSku: item.externalSku,
          categoryId: categoryId || null,
          isActive: true,
        },
      });
      await prisma.vendorImportItem.update({
        where: { id: item.id },
        data: { status: 'approved', productId: product.id, shippingCost: shippingCost || 0, marginAmount },
      });
      created.push(product);
    }

    for (const custom of customItems) {
      const vendor = await prisma.vendor.findUnique({ where: { id: asId(custom.vendorId) } });
      if (!vendor) {
        return res.status(404).json({ error: 'Vendor not found for custom product.' });
      }
      const sku = custom.externalSku || 'CUST-SKU';
      const slug = makeSlug(custom.name, sku);
      const itemShipping = custom.shippingCost ?? shippingCost ?? 0;
      const itemMargin = custom.marginAmount ?? marginAmount ?? 0;
      const base = custom.costPrice + itemShipping;
      const finalPrice = custom.customPriceOverride || customPriceOverride || computePrice(base, itemMargin, base + itemMargin);
      const product = await prisma.product.create({
        data: {
          name: custom.name,
          slug,
          description: custom.description || `Custom product from ${vendor.name} (SKU ${sku}).`,
          price: finalPrice,
          costPrice: custom.costPrice,
          dropshipCost: custom.costPrice,
          marginAmount: itemMargin,
          imageUrl: custom.imageUrl || '🏷️',
          stock: 20,
          brandType: 'general',
          vendorId: vendor.id,
          externalSku: sku,
          categoryId: custom.categoryId || categoryId || null,
          isActive: true,
        },
      });
      created.push(product);
    }

    res.status(201).json({ imported: created.length, products: created });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function getVendorProducts(req, res, next) {
  try {
    const vendorId = asId(req.params.vendorId);
    const products = await prisma.product.findMany({
      where: { vendorId },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ products });
  } catch (err) {
    next(err);
  }
}

module.exports = { fetchCatalog, listPendingImports, importSelected, getVendorProducts };
