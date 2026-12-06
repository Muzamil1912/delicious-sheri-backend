const crypto = require('crypto');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/db');
const { verifyToken } = require('../utils/jwt');

const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'nova-coin-d74c9';
const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = null;
let certsExpiresAt = 0;

async function getGoogleCerts() {
  if (cachedCerts && Date.now() < certsExpiresAt) {
    return cachedCerts;
  }
  const resp = await axios.get(GOOGLE_CERTS_URL, { timeout: 10000 });
  const cacheControl = String(resp.headers['cache-control'] || '');
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  cachedCerts = resp.data;
  certsExpiresAt = Date.now() + Math.max(60, maxAgeSec - 30) * 1000;
  return cachedCerts;
}

async function verifyFirebaseIdToken(token) {
  const decodedComplete = jwt.decode(token, { complete: true });
  const kid = decodedComplete?.header?.kid;
  if (!kid) throw new Error('Missing Firebase token key id.');

  let certs = await getGoogleCerts();
  let cert = certs[kid];
  if (!cert) {
    // Force refresh once in case keys rotated
    certsExpiresAt = 0;
    certs = await getGoogleCerts();
    cert = certs[kid];
  }
  if (!cert) throw new Error('Unknown Firebase signing key.');

  const payload = jwt.verify(token, cert, {
    algorithms: ['RS256'],
    audience: FIREBASE_PROJECT_ID,
    issuer: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
  });

  if (!payload?.sub) throw new Error('Invalid Firebase token subject.');
  return {
    uid: payload.sub,
    email: payload.email || '',
    name: payload.name || '',
  };
}

function generateReferralCode() {
  return crypto.randomBytes(4).toString('hex').toUpperCase();
}

function generateWalletAddress() {
  return 'NVX' + crypto.randomBytes(12).toString('hex').toUpperCase();
}

async function getOrCreateNovaAccount({ email, name, firebaseUid, dsUserId }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail) {
    throw new Error('Account email is required.');
  }

  let account = await prisma.novaAccount.findUnique({ where: { email: normalizedEmail } });
  if (!account) {
    const cleanName = (name || normalizedEmail.split('@')[0] || 'Miner').trim();
    account = await prisma.novaAccount.create({
      data: {
        email: normalizedEmail,
        name: cleanName,
        firebaseUid: firebaseUid || null,
        dsUserId: dsUserId || null,
        walletAddress: generateWalletAddress(),
        referralCode: generateReferralCode(),
      },
    });
  } else {
    const updates = {};
    if (firebaseUid && !account.firebaseUid) updates.firebaseUid = firebaseUid;
    if (dsUserId && !account.dsUserId) updates.dsUserId = dsUserId;
    if (name && (!account.name || account.name === 'Miner' || account.name === 'User')) {
      updates.name = name.trim();
    }
    if (Object.keys(updates).length > 0) {
      account = await prisma.novaAccount.update({ where: { id: account.id }, data: updates });
    }
  }
  return account;
}

async function resolveUserFromRequest(req) {
  const authHeader = req.headers.authorization || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  const token = bearer || req.cookies?.ds_token || null;
  if (!token) return null;

  // 1. Try Delicious Sheri customer JWT
  try {
    const decoded = verifyToken(token);
    if (decoded?.id && (!decoded.role || decoded.role === 'customer')) {
      const dsUser = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: { id: true, email: true, name: true },
      });
      if (dsUser) {
        return getOrCreateNovaAccount({
          email: dsUser.email,
          name: dsUser.name,
          dsUserId: dsUser.id,
        });
      }
    }
  } catch {
    // Fall through to Firebase ID token verification
  }

  // 2. Try Firebase ID token (Nexvora)
  const fb = await verifyFirebaseIdToken(token);
  const email = fb.email || `${fb.uid}@firebase.local`;
  const dsUser = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
    select: { id: true, name: true },
  }).catch(() => null);

  return getOrCreateNovaAccount({
    email,
    name: fb.name || dsUser?.name || email.split('@')[0],
    firebaseUid: fb.uid,
    dsUserId: dsUser?.id || null,
  });
}

async function requireNovaUser(req, res, next) {
  try {
    const account = await resolveUserFromRequest(req);
    if (!account) {
      return res.status(401).json({ error: 'Authentication required. Please sign in.' });
    }
    req.novaAccount = account;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
  }
}

async function attachNovaUserIfPresent(req, res, next) {
  try {
    const account = await resolveUserFromRequest(req);
    if (account) req.novaAccount = account;
  } catch {
    // optional
  }
  next();
}

module.exports = {
  verifyFirebaseIdToken,
  getOrCreateNovaAccount,
  requireNovaUser,
  attachNovaUserIfPresent,
};
