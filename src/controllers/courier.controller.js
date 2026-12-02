const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');

const DEFAULTS = [
  { name: 'Local Rider Network', kind: 'local', city: 'Karachi', expressFee: 350, economyFee: 200, expressDays: 1, standardDays: 3, isAuthorized: true, trackingUrlTemplate: '' },
  { name: 'TCS', kind: 'distant', city: 'Karachi', expressFee: 900, economyFee: 450, expressDays: 2, standardDays: 5, isAuthorized: true, trackingUrlTemplate: 'https://www.tcsexpress.com/track/{trackingId}' },
  { name: 'Leopards Courier', kind: 'distant', city: 'Lahore', expressFee: 850, economyFee: 400, expressDays: 2, standardDays: 6, isAuthorized: true, trackingUrlTemplate: 'https://www.leopardscourier.com/tracking?id={trackingId}' },
];

async function ensureDefaults() {
  const count = await prisma.courierCompany.count();
  if (count > 0) return;
  await prisma.courierCompany.createMany({ data: DEFAULTS.map((row) => ({ ...row, isActive: true })) });
}

const courierSchema = z.object({
  name: z.string().min(2),
  kind: z.enum(['local', 'distant']),
  city: z.string().optional().nullable(),
  trackingUrlTemplate: z.string().optional().nullable(),
  expressFee: z.number().min(0),
  economyFee: z.number().min(0),
  expressDays: z.number().int().positive(),
  standardDays: z.number().int().positive(),
  notes: z.string().optional().nullable(),
});

async function listCouriers(req, res, next) {
  try {
    await ensureDefaults();
    const couriers = await prisma.courierCompany.findMany({ orderBy: { createdAt: 'asc' } });
    res.json({ couriers });
  } catch (err) {
    next(err);
  }
}

async function createCourier(req, res, next) {
  try {
    const data = courierSchema.parse(req.body);
    const courier = await prisma.courierCompany.create({ data: { ...data, isAuthorized: false, isActive: true } });
    res.status(201).json({ courier });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function updateCourier(req, res, next) {
  try {
    const data = courierSchema.partial().parse(req.body);
    const courier = await prisma.courierCompany.update({ where: { id: asId(req.params.id) }, data });
    res.json({ courier });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function authorizeCourier(req, res, next) {
  try {
    const existing = await prisma.courierCompany.findUnique({ where: { id: asId(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Courier not found.' });
    const courier = await prisma.courierCompany.update({
      where: { id: existing.id },
      data: { isAuthorized: !existing.isAuthorized },
    });
    res.json({ courier });
  } catch (err) {
    next(err);
  }
}

async function publicOptions(req, res, next) {
  try {
    await ensureDefaults();
    const couriers = await prisma.courierCompany.findMany({
      where: { isActive: true, isAuthorized: true },
      orderBy: { economyFee: 'asc' },
    });
    const options = couriers.flatMap((courier) => ([
      {
        id: `${courier.id}:express`,
        courierId: courier.id,
        courierName: courier.name,
        kind: courier.kind,
        speed: 'express',
        label: `${courier.name} · Express`,
        fee: courier.expressFee,
        days: courier.expressDays,
      },
      {
        id: `${courier.id}:economy`,
        courierId: courier.id,
        courierName: courier.name,
        kind: courier.kind,
        speed: 'economy',
        label: `${courier.name} · Economy`,
        fee: courier.economyFee,
        days: courier.standardDays,
      },
    ]));
    res.json({ options });
  } catch (err) {
    next(err);
  }
}

module.exports = { listCouriers, createCourier, updateCourier, authorizeCourier, publicOptions };
