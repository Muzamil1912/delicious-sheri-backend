const { z } = require('zod');
const prisma = require('../utils/db');

async function getOrCreateSettings() {
  const existing = await prisma.platformSetting.findFirst();
  if (existing) return existing;
  return prisma.platformSetting.create({ data: { assignmentMode: 'manual' } });
}

async function getSettings(req, res, next) {
  try {
    const settings = await getOrCreateSettings();
    res.json({ settings });
  } catch (err) {
    next(err);
  }
}

const updateSchema = z.object({ assignmentMode: z.enum(['auto', 'manual']) });

async function updateSettings(req, res, next) {
  try {
    const data = updateSchema.parse(req.body);
    const existing = await getOrCreateSettings();
    const settings = await prisma.platformSetting.update({
      where: { id: existing.id },
      data,
    });
    res.json({ settings });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

module.exports = { getSettings, updateSettings };