const DEMO_PRODUCTS = [
  { sku: 'SBX-MITHAI-01', name: 'Assorted Mithai Box', imageUrl: '🎁', costPrice: 1200, description: 'Sandbox dropship box of mixed mithai.' },
  { sku: 'SBX-DATES-02', name: 'Premium Ajwa Dates 500g', imageUrl: '🌴', costPrice: 850, description: 'Sandbox imported dates.' },
  { sku: 'SBX-CAKE-03', name: 'Celebration Cake 1kg', imageUrl: '🍰', costPrice: 1600, description: 'Sandbox bakery cake fulfilled by a partner kitchen.' },
  { sku: 'SBX-NUTS-04', name: 'Dry Fruit Gift Tray', imageUrl: '🥜', costPrice: 2100, description: 'Sandbox dry-fruit tray.' },
];

function normalizeItem(raw) {
  const sku = raw.sku || raw.externalSku || raw.id || raw.productId;
  const name = raw.name || raw.title;
  const costPrice = Number(raw.costPrice ?? raw.price ?? raw.cost ?? 0);
  if (!sku || !name || !Number.isFinite(costPrice)) return null;
  return {
    sku: String(sku),
    name: String(name),
    imageUrl: raw.imageUrl || raw.image || null,
    description: raw.description || null,
    costPrice,
  };
}

function isSandbox(vendor) {
  const url = vendor.catalogUrl || '';
  const slug = vendor.directorySlug || '';
  return slug === 'sandbox' || url.includes('/suppliers/demo-catalog');
}

async function pullCatalog(vendor) {
  if (isSandbox(vendor)) return DEMO_PRODUCTS.map((item) => ({ ...item }));
  if (!vendor.catalogUrl) {
    const error = new Error('Save a catalog URL before pulling products from this supplier.');
    error.status = 400;
    throw error;
  }

  const headers = { Accept: 'application/json' };
  if (vendor.externalApiKey) {
    headers.Authorization = `Bearer ${vendor.externalApiKey}`;
    headers['X-Api-Key'] = vendor.externalApiKey;
  }

  const response = await fetch(vendor.catalogUrl, { headers, signal: AbortSignal.timeout(12000) });
  const contentType = response.headers.get('content-type') || '';
  if (!response.ok) {
    const error = new Error(`Supplier catalog returned HTTP ${response.status}.`);
    error.status = 502;
    throw error;
  }
  if (!contentType.includes('application/json')) {
    const error = new Error('Supplier catalog did not return JSON. Paste a product-feed URL that responds with an array of products.');
    error.status = 502;
    throw error;
  }

  const body = await response.json();
  const list = Array.isArray(body) ? body : body.products || body.items || body.data;
  if (!Array.isArray(list)) {
    const error = new Error('Supplier catalog JSON must be an array, or an object with a products array.');
    error.status = 502;
    throw error;
  }

  const items = list.map(normalizeItem).filter(Boolean);
  if (items.length === 0) {
    const error = new Error('Supplier catalog did not include any products with a sku, name, and cost.');
    error.status = 502;
    throw error;
  }
  return items;
}

module.exports = { pullCatalog, DEMO_PRODUCTS };
