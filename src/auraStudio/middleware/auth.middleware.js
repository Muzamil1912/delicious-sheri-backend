const jwt = require('jsonwebtoken');
const { loadDb, sanitizeUser } = require('../config/store');

const JWT_SECRET = process.env.JWT_SECRET || 'aura_studio_dev_jwt_secret_change_in_prod_2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

function signAuthToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

function extractBearerToken(req) {
  const header = String(req.headers.authorization || '');
  if (header.startsWith('Bearer ')) return header.slice(7).trim();
  return null;
}

function requireAuth(req, res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Authentication required. Please sign in.' });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    const db = loadDb();
    const user = db.users.find((u) => u.id === decoded.sub);
    if (!user) {
      return res.status(401).json({ error: 'Account session no longer exists.' });
    }
    req.user = user;
    req.safeUser = sanitizeUser(user);
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

function optionalAuth(req, res, next) {
  try {
    const token = extractBearerToken(req);
    if (token) {
      const decoded = jwt.verify(token, JWT_SECRET);
      const db = loadDb();
      const user = db.users.find((u) => u.id === decoded.sub);
      if (user) {
        req.user = user;
        req.safeUser = sanitizeUser(user);
      }
    }
  } catch {
    // Ignore invalid optional token
  }
  return next();
}

/**
 * Strict Owner-Only Isolation Middleware.
 * Ensures the Master Admin panel and controls are completely invisible and unreachable by Sub-Admins.
 */
function requireOwner(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.user.role !== 'owner') {
    return res.status(403).json({
      error: 'Access Denied: Isolated Master Owner privilege required.',
      code: 'OWNER_ONLY_ISOLATION',
    });
  }
  return next();
}

module.exports = {
  signAuthToken,
  requireAuth,
  optionalAuth,
  requireOwner,
};
