const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { pullCatalog } = require('../services/supplierCatalog');
const { computePrice } = require('../utils/pricing');

const DIRECTORY = [
  { slug: 'sandbox', name: 'Delicious Sheri Sandbox Catalog', website: 'https://sandbox.delicious-sheri.local', kind: 'dropship', city: 'Karachi', description: 'Built-in product feed. Pull products here without an external account.' },
  { slug: 'aliexpress', name: 'AliExpress Dropship', website: 'https://www.aliexpress.com', kind: 'dropship', city: 'Shenzhen', description: 'Save an AliExpress API key and a JSON product-feed URL.' },
  { slug: 'daraz', name: 'Daraz Marketplace', website: 'https://www.daraz.pk', kind: 'dropship', city: 'Karachi', description: 'Pakistan marketplace supplier feed.' },
  { slug: 'amazon', name: 'Amazon', website: 'https://www.amazon.com', kind: 'dropship', city: 'Seattle', description: 'Connect a product feed URL and API key from your seller account.' },
  { slug: 'tcs', name: 'TCS Courier', website: 'https://www.tcsexpress.com', kind: 'courier', city: 'Karachi', description: 'Nationwide courier company.' },
  { slug: 'leopards', name: 'Leopards Courier', website: 'https://www.leopardscourier.com', kind: 'courier', city: 'Lahore', description: 'Intercity courier network.' },
  { slug: 'trax', name: 'Trax Logistics', website: 'https://trax.pk', kind: 'courier', city: 'Karachi', description: 'Local last-mile logistics network.' },
];

function searchSuppliers(req, res) {
  const q = String(req.query.q || '').trim().toLowerCase();
  const results = DIRECTORY.filter((item) => {
    if (!q) return true;
    return [item.name, item.website, item.city, item.kind, item.description].join(' ').toLowerCase().includes(q);
  });
  res.json({ results });
}

const connectSchema = z.object({
  slug: z.string().min(2),
  externalApiKey: z.string().min(4),
  catalogUrl: z.string().optional().nullable(),
  webhookUrl: z.string().optional().nullable(),
  city: z.string().optional(),
  expressDays: z.number().int().positive().optional(),
  standardDays: z.number().int().positive().optional(),
});

async function connectSupplier(req, res, next) {
  try {
    const data = connectSchema.parse(req.body);
    const listing = DIRECTORY.find((item) => item.slug === data.slug);
    if (!listing) return res.status(404).json({ error: 'Supplier was not found in the directory.' });

    const catalogUrl = data.slug === 'sandbox'
      ? `${req.protocol}://${req.get('host')}/api/suppliers/demo-catalog`
      : (data.catalogUrl || null);

    const vendor = await prisma.vendor.create({
      data: {
        name: listing.name,
        city: data.city || listing.city,
        supplierKind: listing.kind,
        website: listing.website,
        directorySlug: listing.slug,
        externalApiKey: data.externalApiKey,
        catalogUrl,
        webhookUrl: data.webhookUrl || null,
        expressDays: data.expressDays || (listing.kind === 'courier' ? 2 : 3),
        standardDays: data.standardDays || (listing.kind === 'courier' ? 6 : 7),
        connectionStatus: 'connected',
        settlementMode: 'khata',
      },
    });
    res.status(201).json({ vendor });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function updateConnection(req, res, next) {
  try {
    const id = asId(req.params.id);
    const data = connectSchema.partial().parse(req.body);
    const vendor = await prisma.vendor.update({
      where: { id },
      data: {
        externalApiKey: data.externalApiKey,
        catalogUrl: data.catalogUrl,
        webhookUrl: data.webhookUrl,
        city: data.city,
        expressDays: data.expressDays,
        standardDays: data.standardDays,
        connectionStatus: data.externalApiKey ? 'connected' : undefined,
      },
    });
    res.json({ vendor });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function pullProducts(req, res, next) {
  try {
    const vendor = await prisma.vendor.findUnique({ where: { id: asId(req.params.id) } });
    if (!vendor) return res.status(404).json({ error: 'Supplier not found.' });
    if (vendor.connectionStatus !== 'connected' && !vendor.externalApiKey && vendor.directorySlug !== 'sandbox') {
      return res.status(400).json({ error: 'Save an API key before pulling products.' });
    }

    const catalog = await pullCatalog(vendor);
    const created = [];
    for (const item of catalog) {
      const row = await prisma.vendorImportItem.create({
        data: {
          vendorId: vendor.id,
          externalSku: item.sku,
          name: item.name,
          imageUrl: item.imageUrl,
          description: item.description,
          costPrice: item.costPrice,
          shippingCost: 0,
          marginAmount: 0,
          fastestDeliveryDays: vendor.expressDays || 2,
          standardDeliveryDays: vendor.standardDays || 6,
          status: 'fetched',
        },
      });
      created.push(row);
    }
    res.json({ items: created });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ error: err.message });
    next(err);
  }
}

async function listQueue(req, res, next) {
  try {
    const items = await prisma.vendorImportItem.findMany({
      where: { status: 'fetched' },
      orderBy: { createdAt: 'desc' },
      include: { vendor: { select: { id: true, name: true, city: true, supplierKind: true } } },
    });
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

const approveSchema = z.object({
  marginAmount: z.number().min(0).default(0),
  dropshipCost: z.number().min(0).optional(),
  shippingCost: z.number().min(0).optional(),
  fastestDeliveryDays: z.number().int().positive().optional(),
  standardDeliveryDays: z.number().int().positive().optional(),
  courierCompanyId: z.string().optional().nullable(),
});

async function approveImport(req, res, next) {
  try {
    const item = await prisma.vendorImportItem.findUnique({ where: { id: asId(req.params.id) } });
    if (!item) return res.status(404).json({ error: 'Imported product was not found.' });
    if (item.status === 'approved') return res.status(400).json({ error: 'This product is already approved.' });

    const config = approveSchema.parse(req.body || {});
    const dropshipCost = config.dropshipCost ?? item.costPrice;
    const shippingCost = config.shippingCost ?? item.shippingCost ?? 0;
    const marginAmount = config.marginAmount ?? item.marginAmount ?? 0;
    const price = computePrice(dropshipCost + shippingCost, marginAmount, dropshipCost + shippingCost + marginAmount);
    const slug = `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${item.externalSku.toLowerCase()}-${Date.now()}`;

    const product = await prisma.product.create({
      data: {
        name: item.name,
        slug,
        description: item.description || `Imported from supplier catalog (SKU ${item.externalSku}).`,
        price,
        costPrice: dropshipCost,
        dropshipCost,
        marginAmount,
        imageUrl: item.imageUrl || '📦',
        stock: 20,
        brandType: 'general',
        vendorId: item.vendorId,
        externalSku: item.externalSku,
        isActive: true,
        fastestDeliveryDays: config.fastestDeliveryDays || item.fastestDeliveryDays,
        standardDeliveryDays: config.standardDeliveryDays || item.standardDeliveryDays,
        courierCompanyId: config.courierCompanyId || null,
      },
    });

    await prisma.vendorImportItem.update({
      where: { id: item.id },
      data: {
        status: 'approved',
        productId: product.id,
        costPrice: dropshipCost,
        shippingCost,
        marginAmount,
        fastestDeliveryDays: product.fastestDeliveryDays,
        standardDeliveryDays: product.standardDeliveryDays,
      },
    });

    res.status(201).json({ product });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function rejectImport(req, res, next) {
  try {
    const item = await prisma.vendorImportItem.update({
      where: { id: asId(req.params.id) },
      data: { status: 'rejected' },
    });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

const fulfillmentSchema = z.object({
  vendorId: z.string().optional().nullable(),
  courierCompanyId: z.string().optional().nullable(),
  dropshipCost: z.number().min(0).optional().nullable(),
  costPrice: z.number().min(0).optional().nullable(),
  marginAmount: z.number().min(0).optional().nullable(),
  fastestDeliveryDays: z.number().int().positive().optional().nullable(),
  standardDeliveryDays: z.number().int().positive().optional().nullable(),
});

async function updateFulfillment(req, res, next) {
  try {
    const id = asId(req.params.id);
    const data = fulfillmentSchema.parse(req.body);
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Product not found.' });

    const cost = data.dropshipCost ?? data.costPrice ?? existing.costPrice;
    const margin = data.marginAmount ?? existing.marginAmount;
    const price = cost != null && margin != null
      ? computePrice(cost, margin, existing.price)
      : existing.price;

    const product = await prisma.product.update({
      where: { id },
      data: {
        vendorId: data.vendorId === undefined ? undefined : data.vendorId,
        courierCompanyId: data.courierCompanyId === undefined ? undefined : data.courierCompanyId,
        dropshipCost: data.dropshipCost === undefined ? undefined : data.dropshipCost,
        costPrice: cost,
        marginAmount: margin,
        fastestDeliveryDays: data.fastestDeliveryDays,
        standardDeliveryDays: data.standardDeliveryDays,
        price,
      },
    });
    res.json({ product });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

function demoCatalog(req, res) {
  res.json({ products: require('../services/supplierCatalog').DEMO_PRODUCTS });
}

module.exports = {
  searchSuppliers,
  connectSupplier,
  updateConnection,
  pullProducts,
  listQueue,
  approveImport,
  rejectImport,
  updateFulfillment,
  demoCatalog,
};
