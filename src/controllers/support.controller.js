const crypto = require('crypto');
const { z } = require('zod');
const prisma = require('../utils/db');
const { asId } = require('../utils/ids');
const { verifyToken } = require('../utils/jwt');
const { emitToAdmin, emitToSupport } = require('../realtime');

function actorFromRequest(req) {
  const adminToken = req.cookies?.ds_admin_token;
  const riderToken = req.cookies?.ds_rider_token;
  const customerToken = req.cookies?.ds_token;
  try {
    if (adminToken) {
      const decoded = verifyToken(adminToken);
      if (decoded.role === 'admin' || decoded.role === 'superadmin') return { role: 'admin', name: decoded.username || 'Admin' };
    }
  } catch (err) { /* fall through */ }
  try {
    if (riderToken) {
      const decoded = verifyToken(riderToken);
      if (decoded.role === 'rider') return { role: 'rider', id: decoded.id, name: decoded.fullName || decoded.name || 'Rider' };
    }
  } catch (err) { /* fall through */ }
  try {
    if (customerToken) {
      const decoded = verifyToken(customerToken);
      if (!decoded.role || decoded.role === 'customer') return { role: 'customer', id: decoded.id, name: decoded.name || 'Customer' };
    }
  } catch (err) { /* guest */ }
  return { role: 'guest', name: 'Guest' };
}

const openSchema = z.object({
  channel: z.enum(['customer', 'rider']).default('customer'),
  subject: z.string().min(2).max(140),
  message: z.string().min(1).max(4000),
  guestName: z.string().min(2).optional(),
  guestEmail: z.string().email().optional(),
});

async function openThread(req, res, next) {
  try {
    const data = openSchema.parse(req.body);
    const actor = actorFromRequest(req);
    if (data.channel === 'rider' && actor.role !== 'rider') {
      return res.status(401).json({ error: 'Sign in as a rider to open a rider support chat.' });
    }
    if (actor.role === 'guest' && data.channel === 'customer' && !data.guestEmail) {
      return res.status(400).json({ error: 'Add your email so we can keep this chat tied to you.' });
    }

    const accessKey = crypto.randomBytes(18).toString('hex');
    const thread = await prisma.supportThread.create({
      data: {
        channel: data.channel,
        subject: data.subject,
        guestName: data.guestName || actor.name,
        guestEmail: data.guestEmail || null,
        userId: actor.role === 'customer' ? actor.id : null,
        riderId: actor.role === 'rider' ? actor.id : null,
        accessKey,
        messages: {
          create: {
            senderRole: actor.role === 'guest' ? 'customer' : actor.role,
            senderName: data.guestName || actor.name,
            body: data.message,
          },
        },
      },
      include: { messages: true },
    });

    emitToAdmin('support:thread', { thread });
    res.status(201).json({ thread, accessKey });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function assertThreadAccess(req, thread) {
  const actor = actorFromRequest(req);
  if (actor.role === 'admin') return actor;
  const key = req.headers['x-thread-key'] || req.query.accessKey;
  if (thread.accessKey && key === thread.accessKey) return actor;
  if (actor.role === 'rider' && thread.riderId === actor.id) return actor;
  if (actor.role === 'customer' && thread.userId === actor.id) return actor;
  return null;
}

async function getThread(req, res, next) {
  try {
    const thread = await prisma.supportThread.findUnique({
      where: { id: asId(req.params.id) },
      include: { messages: { orderBy: { createdAt: 'asc' } } },
    });
    if (!thread) return res.status(404).json({ error: 'Support chat not found.' });
    const actor = await assertThreadAccess(req, thread);
    if (!actor) return res.status(403).json({ error: 'You cannot open this chat.' });
    const safe = { ...thread };
    if (actor.role !== 'admin') delete safe.accessKey;
    res.json({ thread: safe });
  } catch (err) {
    next(err);
  }
}

const messageSchema = z.object({ body: z.string().min(1).max(4000) });

async function postMessage(req, res, next) {
  try {
    const thread = await prisma.supportThread.findUnique({ where: { id: asId(req.params.id) } });
    if (!thread) return res.status(404).json({ error: 'Support chat not found.' });
    if (thread.status === 'closed') return res.status(400).json({ error: 'This chat is closed.' });
    const actor = await assertThreadAccess(req, thread);
    if (!actor) return res.status(403).json({ error: 'You cannot reply in this chat.' });

    const { body } = messageSchema.parse(req.body);
    const senderRole = actor.role === 'guest' ? 'customer' : actor.role;
    const message = await prisma.supportMessage.create({
      data: {
        threadId: thread.id,
        senderRole,
        senderName: actor.name || senderRole,
        body,
      },
    });
    await prisma.supportThread.update({ where: { id: thread.id }, data: { updatedAt: new Date() } });

    const payload = { threadId: thread.id, message };
    emitToAdmin('support:message', payload);
    emitToSupport(thread.id, 'support:message', payload);
    res.status(201).json({ message });
  } catch (err) {
    if (err.name === 'ZodError') return res.status(400).json({ error: err.errors[0].message });
    next(err);
  }
}

async function listMine(req, res, next) {
  try {
    const actor = actorFromRequest(req);
    if (actor.role !== 'rider' && actor.role !== 'customer') {
      return res.json({ threads: [] });
    }
    const where = actor.role === 'rider' ? { riderId: actor.id } : { userId: actor.id };
    const threads = await prisma.supportThread.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      include: { messages: { orderBy: { createdAt: 'desc' }, take: 1 } },
    });
    res.json({ threads });
  } catch (err) {
    next(err);
  }
}

async function adminList(req, res, next) {
  try {
    const threads = await prisma.supportThread.findMany({
      orderBy: { updatedAt: 'desc' },
      include: { messages: { orderBy: { createdAt: 'desc' }, take: 1 } },
    });
    res.json({ threads });
  } catch (err) {
    next(err);
  }
}

async function closeThread(req, res, next) {
  try {
    const thread = await prisma.supportThread.update({
      where: { id: asId(req.params.id) },
      data: { status: 'closed' },
    });
    emitToSupport(thread.id, 'support:closed', { threadId: thread.id });
    res.json({ thread });
  } catch (err) {
    next(err);
  }
}

module.exports = { openThread, getThread, postMessage, listMine, adminList, closeThread };
