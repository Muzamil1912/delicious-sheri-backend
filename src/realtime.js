// ---------------------------------------------------------------------------
// REAL-TIME LAYER (Socket.IO)
// ---------------------------------------------------------------------------
// Three logical channels, all over one Socket.IO server:
//   - "admin" room       -> every open Odin Control Alpha admin panel joins this.
//                           Receives: rider:location, sos:new, sos:resolved,
//                           order:status-changed.
//   - "rider:<riderId>"  -> a specific rider's browser tab joins this on login.
//                           Receives: order:assigned, order:transferred, sos:ack.
//   - "customer:<orderNumber>" -> a customer tracking a specific order joins this.
//                           Receives: order:status-changed (for that order only).
//
// This file exports a single `initRealtime(httpServer)` called once from
// server.js, plus small helper emitters used by the controllers.
// ---------------------------------------------------------------------------

const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

let io = null;

function getAllowedOrigins() {
  const extra = (process.env.EXTRA_CORS_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return Array.from(new Set([
    process.env.CUSTOMER_URL,
    process.env.ADMIN_URL,
    process.env.RIDER_URL,
    'https://delicious-sheri-backend.onrender.com',
    'https://nova-coin-d74c9.web.app',
    'https://nova-coin-d74c9.firebaseapp.com',
    'https://delicious-sheri.web.app',
    'https://delicious-sheri.firebaseapp.com',
    'https://delicious-sheri-admin.web.app',
    'https://delicious-sheri-admin.firebaseapp.com',
    'https://delicious-sheri-riders.web.app',
    'https://delicious-sheri-riders.firebaseapp.com',
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    ...extra,
  ].filter(Boolean)));
}

function initRealtime(httpServer) {
  const allowedOrigins = getAllowedOrigins();
  io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins.length ? allowedOrigins : true,
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    socket.on('join:admin', () => socket.join('admin'));
    socket.on('join:rider', (riderId) => { if (riderId) socket.join(`rider:${riderId}`); });
    socket.on('join:order', (orderNumber) => { if (orderNumber) socket.join(`customer:${orderNumber}`); });
    socket.on('join:nova', (accountId) => { if (accountId) socket.join(`nova:${accountId}`); });
    socket.on('join:user', (userId) => { if (userId) socket.join(`user:${userId}`); });
    socket.on('join:email', (email) => {
      const clean = String(email || '').trim().toLowerCase();
      if (clean) socket.join(`email:${clean}`);
    });
    socket.on('join:partner', (vendorId) => { if (vendorId) socket.join(`partner:${vendorId}`); });
    socket.on('join:agent', (sessionId) => { if (sessionId) socket.join(`agent:${sessionId}`); });

    // Aura Studio Platform — Isolated Master Owner Guardian & Real-Time Translation Rooms
    socket.on('auth:join', ({ token } = {}) => {
      if (!token) return;
      try {
        const secret = process.env.JWT_SECRET || 'aura_studio_dev_jwt_secret_change_in_prod_2026';
        const decoded = jwt.verify(token, secret);
        socket.join(`user:${decoded.sub}`);
        if (decoded.role === 'owner') {
          socket.join('owner:guardian');
        }
        socket.emit('auth:joined', { userId: decoded.sub, role: decoded.role });
      } catch {
        // Ignore invalid socket token
      }
    });
    socket.on('bridge:join', ({ sessionId = 'live-storefront' } = {}) => {
      socket.join(`translate:${sessionId}`);
    });
    socket.on('join:support', async ({ threadId, accessKey } = {}) => {
      if (!threadId) return;
      try {
        const prisma = require('./utils/db');
        const thread = await prisma.supportThread.findUnique({ where: { id: String(threadId) } });
        if (thread && thread.accessKey === accessKey) socket.join(`support:${thread.id}`);
      } catch (err) {
        // Ignore a bad join; the REST API still enforces access.
      }
    });

    // Rider's browser streams its own GPS position while an order is active.
    // Broadcast straight to the admin room — this is what powers the live map.
    socket.on('rider:location', ({ riderId, lat, lng }) => {
      io.to('admin').emit('rider:location', { riderId, lat, lng, at: Date.now() });
    });

    socket.on('disconnect', () => {
      // Optionally: mark rider offline after a grace period. Kept simple here —
      // the rider's own explicit "going offline" action (or next location ping
      // timeout) is what the admin dashboard should really key off of.
    });
  });

  return io;
}

function emitToAdmin(event, payload) {
  if (io) io.to('admin').emit(event, payload);
}

function emitToRider(riderId, event, payload) {
  if (io) io.to(`rider:${riderId}`).emit(event, payload);
}

function emitToOrderWatchers(orderNumber, event, payload) {
  if (io) io.to(`customer:${orderNumber}`).emit(event, payload);
}

function emitToSupport(threadId, event, payload) {
  if (io) io.to(`support:${threadId}`).emit(event, payload);
}

function emitToNovaAccount(accountId, event, payload) {
  if (io && accountId) io.to(`nova:${accountId}`).emit(event, payload);
}

function emitToUser(userId, event, payload) {
  if (io && userId) io.to(`user:${userId}`).emit(event, payload);
}

function emitToEmail(email, event, payload) {
  const clean = String(email || '').trim().toLowerCase();
  if (io && clean) io.to(`email:${clean}`).emit(event, payload);
}

function emitToPartner(vendorId, event, payload) {
  if (io && vendorId) io.to(`partner:${vendorId}`).emit(event, payload);
}

function emitTransactionCompleted(targets = {}, payload) {
  if (!io || !payload) return;
  const rooms = new Set();
  if (targets.admin) rooms.add('admin');
  if (targets.orderNumber) rooms.add(`customer:${targets.orderNumber}`);
  for (const uid of targets.userIds || []) if (uid) rooms.add(`user:${uid}`);
  for (const em of targets.emails || []) {
    const clean = String(em || '').trim().toLowerCase();
    if (clean) rooms.add(`email:${clean}`);
  }
  for (const rid of targets.riderIds || []) if (rid) rooms.add(`rider:${rid}`);
  for (const vid of targets.vendorIds || []) if (vid) rooms.add(`partner:${vid}`);
  for (const nid of targets.novaAccountIds || []) if (nid) rooms.add(`nova:${nid}`);
  if (rooms.size > 0) {
    io.to(Array.from(rooms)).emit('transaction:completed', payload);
  }
}

function emitAll(event, payload) {
  if (io) io.emit(event, payload);
}

module.exports = {
  getAllowedOrigins,
  initRealtime,
  emitToAdmin,
  emitToRider,
  emitToOrderWatchers,
  emitToSupport,
  emitToNovaAccount,
  emitToUser,
  emitToEmail,
  emitToPartner,
  emitTransactionCompleted,
  emitAll,
};
