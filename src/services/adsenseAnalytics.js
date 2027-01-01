const crypto = require('crypto');
const axios = require('axios');
const prisma = require('../utils/db');

const ADSENSE_PUBLISHER_DEFAULT = 'ca-pub-3832602020908549';
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const ADSENSE_API_BASE = 'https://adsense.googleapis.com/v2';
const ENCRYPTION_PREFIX = 'enc:v1:';

const SUPPORTED_DATE_RANGES = new Set([
  'TODAY',
  'YESTERDAY',
  'LAST_7_DAYS',
  'LAST_30_DAYS',
  'MONTH_TO_DATE',
  'YEAR_TO_DATE',
]);

let cachedToken = {
  accessToken: '',
  expiresAt: 0,
  credentialFingerprint: '',
};

/**
 * Derives a stable 32-byte AES-256 key from environment configuration for encrypting
 * sensitive OAuth secrets stored in the database.
 */
function getEncryptionKey() {
  const secretSeed =
    String(process.env.ADSENSE_ENCRYPTION_KEY || '').trim() ||
    String(process.env.JWT_SECRET || '').trim() ||
    'delicious-sheri-adsense-vault-key-v1';
  return crypto.createHash('sha256').update(secretSeed).digest();
}

/**
 * Encrypts a plaintext credential using AES-256-GCM.
 */
function encryptSecret(plaintext) {
  const raw = String(plaintext || '').trim();
  if (!raw) return '';
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(raw, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${ENCRYPTION_PREFIX}${iv.toString('base64')}:${authTag.toString('base64')}:${encrypted.toString('base64')}`;
}

/**
 * Decrypts an AES-256-GCM ciphertext back to plaintext.
 * If the stored value is unencrypted legacy text, returns it cleanly.
 */
function decryptSecret(stored) {
  const value = String(stored || '').trim();
  if (!value) return '';
  if (!value.startsWith(ENCRYPTION_PREFIX)) return value;

  try {
    const payload = value.slice(ENCRYPTION_PREFIX.length);
    const [ivB64, tagB64, dataB64] = payload.split(':');
    if (!ivB64 || !tagB64 || !dataB64) return '';

    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      getEncryptionKey(),
      Buffer.from(ivB64, 'base64')
    );
    decipher.setAuthTag(Buffer.from(tagB64, 'base64'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataB64, 'base64')),
      decipher.final(),
    ]);
    return decrypted.toString('utf8').trim();
  } catch {
    // Key rotated or corrupted ciphertext — treat as unset so admin can re-save safely.
    return '';
  }
}

/**
 * Produces a safe masked representation of a secret so raw tokens are never sent to the client UI.
 */
function maskSecret(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  if (raw.length <= 8) return '••••••••';
  const prefix = raw.slice(0, 4);
  const suffix = raw.slice(-4);
  return `${prefix}••••••••${suffix}`;
}

/**
 * Builds a short hash fingerprint for a credential tuple so cached OAuth access tokens
 * are invalidated automatically whenever any credential changes.
 */
function buildCredentialFingerprint({ clientId, clientSecret, refreshToken }) {
  return crypto
    .createHash('sha256')
    .update(`${clientId}|${clientSecret}|${refreshToken}`)
    .digest('hex');
}

/**
 * Clears the in-memory OAuth2 access token cache.
 */
function clearTokenCache() {
  cachedToken = {
    accessToken: '',
    expiresAt: 0,
    credentialFingerprint: '',
  };
}

/**
 * Normalizes a publisher or account ID into Google AdSense API v2 resource format:
 * "ca-pub-3832602020908549" | "pub-3832602020908549" | "accounts/pub-3832602020908549"
 * -> "accounts/pub-3832602020908549"
 */
function normalizeAccountName(rawAccountId) {
  const cleaned = String(rawAccountId || '').trim();
  if (!cleaned) return '';
  if (cleaned.startsWith('accounts/')) {
    return cleaned.replace(/^accounts\/ca-pub-/i, 'accounts/pub-');
  }
  const pubPart = cleaned.replace(/^ca-/i, '');
  if (/^pub-\d+$/i.test(pubPart)) {
    return `accounts/${pubPart}`;
  }
  if (/^\d+$/.test(pubPart)) {
    return `accounts/pub-${pubPart}`;
  }
  return `accounts/${pubPart}`;
}

/**
 * Normalizes a publisher ID for display/tag usage ("ca-pub-...").
 */
function normalizePublisherId(rawPublisherId) {
  const cleaned = String(rawPublisherId || '').trim();
  if (!cleaned) return ADSENSE_PUBLISHER_DEFAULT;
  if (/^accounts\/pub-\d+$/i.test(cleaned)) {
    return `ca-${cleaned.replace(/^accounts\//i, '')}`;
  }
  if (/^pub-\d+$/i.test(cleaned)) {
    return `ca-${cleaned}`;
  }
  if (/^\d+$/.test(cleaned)) {
    return `ca-pub-${cleaned}`;
  }
  return cleaned;
}

const SETUP_STEPS = [
  'Open Google Cloud Console and enable the "AdSense Management API" (v2).',
  'Create an OAuth 2.0 Client ID (Web Application or Desktop) and authorize the scope https://www.googleapis.com/auth/adsense.readonly using your AdSense owner Google account.',
  'Generate a long-lived OAuth 2.0 Refresh Token (for example via Google OAuth 2.0 Playground with your Client ID & Client Secret).',
  'Paste your Client ID, Client Secret, Publisher ID, and Refresh Token in Admin Panel -> Ad Management -> Google AdSense Integration (or set GOOGLE_ADSENSE_* environment variables on Render).',
];

/**
 * Loads raw AdSense configuration from the database (novaConfig.adNetworksConfig)
 * with graceful fallback if the database cannot be queried.
 */
async function readStoredAdNetworksConfig() {
  try {
    const cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
    return cfg?.adNetworksConfig && typeof cfg.adNetworksConfig === 'object'
      ? cfg.adNetworksConfig
      : {};
  } catch {
    return {};
  }
}

/**
 * Resolves effective Google AdSense credentials by combining database-stored settings
 * (priority) with Render environment variable fallbacks.
 */
async function resolveAdSenseCredentials(preloadedConfig = null) {
  const adNetworksConfig = preloadedConfig || (await readStoredAdNetworksConfig());
  const storedCreds =
    adNetworksConfig.adsenseCredentials && typeof adNetworksConfig.adsenseCredentials === 'object'
      ? adNetworksConfig.adsenseCredentials
      : {};

  const dbClientId = String(storedCreds.clientId || '').trim();
  const envClientId = String(process.env.GOOGLE_ADSENSE_CLIENT_ID || '').trim();
  const clientId = dbClientId || envClientId;

  const dbClientSecret = decryptSecret(storedCreds.clientSecretEnc || storedCreds.clientSecret || '');
  const envClientSecret = String(process.env.GOOGLE_ADSENSE_CLIENT_SECRET || '').trim();
  const clientSecret = dbClientSecret || envClientSecret;

  const dbRefreshToken = decryptSecret(storedCreds.refreshTokenEnc || storedCreds.refreshToken || '');
  const envRefreshToken = String(process.env.GOOGLE_ADSENSE_REFRESH_TOKEN || '').trim();
  const refreshToken = dbRefreshToken || envRefreshToken;

  const dbPublisherId = String(
    storedCreds.publisherId || adNetworksConfig.adsenseClientId || ''
  ).trim();
  const envAccountId = String(process.env.GOOGLE_ADSENSE_ACCOUNT_ID || '').trim();
  const rawPublisher = dbPublisherId || envAccountId || ADSENSE_PUBLISHER_DEFAULT;

  const publisherId = normalizePublisherId(rawPublisher);
  const accountName = normalizeAccountName(rawPublisher);

  const missingFields = [];
  const missingEnvVars = [];
  if (!clientId) {
    missingFields.push('Google OAuth Client ID');
    missingEnvVars.push('GOOGLE_ADSENSE_CLIENT_ID');
  }
  if (!clientSecret) {
    missingFields.push('Google OAuth Client Secret');
    missingEnvVars.push('GOOGLE_ADSENSE_CLIENT_SECRET');
  }
  if (!refreshToken) {
    missingFields.push('Google AdSense Refresh Token');
    missingEnvVars.push('GOOGLE_ADSENSE_REFRESH_TOKEN');
  }
  if (!accountName) {
    missingFields.push('AdSense Publisher ID');
    missingEnvVars.push('GOOGLE_ADSENSE_ACCOUNT_ID');
  }

  return {
    clientId,
    clientSecret,
    refreshToken,
    publisherId,
    accountName,
    defaultSlotId: String(adNetworksConfig.adsenseDefaultSlotId || '').trim(),
    autoAdsEnabled: adNetworksConfig.adsenseAutoAdsEnabled !== false,
    thirdPartyNetworks: Array.isArray(adNetworksConfig.thirdPartyNetworks)
      ? adNetworksConfig.thirdPartyNetworks
      : [],
    configured: missingFields.length === 0,
    missingFields,
    missingEnvVars,
    sources: {
      clientId: dbClientId ? 'database' : envClientId ? 'environment' : 'none',
      clientSecret: dbClientSecret ? 'database' : envClientSecret ? 'environment' : 'none',
      refreshToken: dbRefreshToken ? 'database' : envRefreshToken ? 'environment' : 'none',
      publisherId: dbPublisherId ? 'database' : envAccountId ? 'environment' : 'default',
    },
    updatedAt: storedCreds.updatedAt || adNetworksConfig.updatedAt || null,
  };
}

/**
 * Returns safe, non-sensitive status and masked previews for the Admin Panel UI.
 * Raw refresh tokens and client secrets are strictly omitted.
 */
async function getAdSenseConfigStatus(preloadedConfig = null) {
  const creds = await resolveAdSenseCredentials(preloadedConfig);
  return {
    configured: creds.configured,
    publisherId: creds.publisherId,
    accountName: creds.accountName,
    oauthClientId: creds.clientId,
    hasClientId: Boolean(creds.clientId),
    hasClientSecret: Boolean(creds.clientSecret),
    hasRefreshToken: Boolean(creds.refreshToken),
    maskedClientSecret: maskSecret(creds.clientSecret),
    maskedRefreshToken: maskSecret(creds.refreshToken),
    credentialSources: creds.sources,
    missingFields: creds.missingFields,
    missingEnvVars: creds.missingEnvVars,
    updatedAt: creds.updatedAt,
    setupSteps: SETUP_STEPS,
  };
}

/**
 * Persists AdSense settings and OAuth2 credentials securely in the database.
 * Existing encrypted secrets are preserved when blank values are submitted unless
 * explicit clear flags are provided.
 */
async function saveAdSenseSettings(input = {}) {
  let cfg = await prisma.novaConfig.findUnique({ where: { key: 'main' } });
  if (!cfg) {
    cfg = await prisma.novaConfig.create({ data: { key: 'main' } });
  }

  const prev =
    cfg.adNetworksConfig && typeof cfg.adNetworksConfig === 'object'
      ? cfg.adNetworksConfig
      : {};
  const prevCreds =
    prev.adsenseCredentials && typeof prev.adsenseCredentials === 'object'
      ? prev.adsenseCredentials
      : {};

  const incomingPublisherId =
    input.publisherId ?? input.adsensePublisherId ?? input.adsenseClientId ?? undefined;
  const incomingClientId =
    input.clientId ?? input.client_id ?? input.oauthClientId ?? undefined;
  const incomingClientSecret =
    input.clientSecret ?? input.client_secret ?? input.oauthClientSecret ?? undefined;
  const incomingRefreshToken =
    input.refreshToken ?? input.refresh_token ?? input.oauthRefreshToken ?? undefined;
  const incomingDefaultSlotId =
    input.adsenseDefaultSlotId ?? input.defaultSlotId ?? undefined;
  const incomingAutoAdsEnabled =
    input.adsenseAutoAdsEnabled ?? input.autoAdsEnabled ?? undefined;

  const nextPublisherId =
    incomingPublisherId !== undefined && String(incomingPublisherId).trim() !== ''
      ? normalizePublisherId(incomingPublisherId)
      : normalizePublisherId(prevCreds.publisherId || prev.adsenseClientId || ADSENSE_PUBLISHER_DEFAULT);

  const nextClientId =
    incomingClientId !== undefined
      ? String(incomingClientId).trim()
      : String(prevCreds.clientId || '').trim();

  let nextClientSecretEnc = prevCreds.clientSecretEnc || '';
  if (input.clearClientSecret === true) {
    nextClientSecretEnc = '';
  } else if (incomingClientSecret !== undefined && String(incomingClientSecret).trim() !== '') {
    nextClientSecretEnc = encryptSecret(incomingClientSecret);
  }

  let nextRefreshTokenEnc = prevCreds.refreshTokenEnc || '';
  if (input.clearRefreshToken === true) {
    nextRefreshTokenEnc = '';
  } else if (incomingRefreshToken !== undefined && String(incomingRefreshToken).trim() !== '') {
    nextRefreshTokenEnc = encryptSecret(incomingRefreshToken);
  }

  const nowIso = new Date().toISOString();

  const nextCredentials = {
    publisherId: nextPublisherId,
    clientId: nextClientId,
    clientSecretEnc: nextClientSecretEnc,
    refreshTokenEnc: nextRefreshTokenEnc,
    updatedAt: nowIso,
  };

  const nextConfig = {
    ...prev,
    adsenseClientId: nextPublisherId,
    adsenseDefaultSlotId:
      incomingDefaultSlotId !== undefined
        ? String(incomingDefaultSlotId).trim()
        : String(prev.adsenseDefaultSlotId || '').trim(),
    adsenseAutoAdsEnabled:
      incomingAutoAdsEnabled !== undefined
        ? Boolean(incomingAutoAdsEnabled)
        : prev.adsenseAutoAdsEnabled !== false,
    thirdPartyNetworks: Array.isArray(input.thirdPartyNetworks)
      ? input.thirdPartyNetworks
      : prev.thirdPartyNetworks || [],
    adsenseCredentials: nextCredentials,
    updatedAt: nowIso,
  };

  await prisma.novaConfig.update({
    where: { key: 'main' },
    data: { adNetworksConfig: nextConfig },
  });

  // Invalidate cached OAuth access token so the next AdSense API request uses saved credentials.
  clearTokenCache();

  const status = await getAdSenseConfigStatus(nextConfig);
  return {
    settings: {
      adsenseClientId: nextConfig.adsenseClientId,
      publisherId: nextPublisherId,
      adsenseDefaultSlotId: nextConfig.adsenseDefaultSlotId,
      adsenseAutoAdsEnabled: nextConfig.adsenseAutoAdsEnabled,
      oauthClientId: status.oauthClientId,
      hasClientSecret: status.hasClientSecret,
      hasRefreshToken: status.hasRefreshToken,
      maskedClientSecret: status.maskedClientSecret,
      maskedRefreshToken: status.maskedRefreshToken,
      credentialSources: status.credentialSources,
      thirdPartyNetworks: nextConfig.thirdPartyNetworks,
      updatedAt: nowIso,
    },
    status,
  };
}

/**
 * Exchanges the saved OAuth2 refresh token for a fresh Google access token,
 * using an in-memory cache keyed by credential fingerprint.
 */
async function getAccessToken(creds, { forceRefresh = false } = {}) {
  const effectiveCreds = creds || (await resolveAdSenseCredentials());
  const fingerprint = buildCredentialFingerprint(effectiveCreds);
  const now = Date.now();

  if (
    !forceRefresh &&
    cachedToken.accessToken &&
    cachedToken.credentialFingerprint === fingerprint &&
    cachedToken.expiresAt - 60_000 > now
  ) {
    return cachedToken.accessToken;
  }

  const body = new URLSearchParams({
    client_id: effectiveCreds.clientId,
    client_secret: effectiveCreds.clientSecret,
    refresh_token: effectiveCreds.refreshToken,
    grant_type: 'refresh_token',
  });

  try {
    const response = await axios.post(GOOGLE_TOKEN_ENDPOINT, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      timeout: 15000,
    });

    const accessToken = response.data?.access_token;
    const expiresInSec = Number(response.data?.expires_in || 3500);
    if (!accessToken) {
      const err = new Error('Google OAuth token response did not include an access token.');
      err.statusCode = 502;
      err.errorCode = 'OAUTH_MISSING_ACCESS_TOKEN';
      throw err;
    }

    cachedToken = {
      accessToken,
      expiresAt: Date.now() + expiresInSec * 1000,
      credentialFingerprint: fingerprint,
    };
    return accessToken;
  } catch (err) {
    clearTokenCache();
    const oauthErrorCode = String(err.response?.data?.error || '').toLowerCase();
    const oauthDesc = err.response?.data?.error_description || err.message || 'Unknown OAuth error';

    if (oauthErrorCode === 'invalid_grant') {
      const wrapped = new Error(
        'Your Google AdSense Refresh Token is invalid, expired, or has been revoked. Please generate a new Refresh Token and save it under Google AdSense Integration.'
      );
      wrapped.statusCode = 401;
      wrapped.errorCode = 'INVALID_OR_EXPIRED_TOKEN';
      throw wrapped;
    }

    if (oauthErrorCode === 'invalid_client') {
      const wrapped = new Error(
        'Your Google OAuth Client ID or Client Secret is invalid. Please verify both credentials in Google Cloud Console and re-save them.'
      );
      wrapped.statusCode = 401;
      wrapped.errorCode = 'INVALID_CLIENT';
      throw wrapped;
    }

    if (oauthErrorCode === 'unauthorized_client') {
      const wrapped = new Error(
        'This OAuth client is not authorized for refresh token exchange. Verify your OAuth client settings and scopes in Google Cloud Console.'
      );
      wrapped.statusCode = 403;
      wrapped.errorCode = 'UNAUTHORIZED_CLIENT';
      throw wrapped;
    }

    const wrapped = new Error(
      `Google AdSense OAuth token refresh failed (${oauthDesc}). Please verify your Client ID, Client Secret, and Refresh Token.`
    );
    wrapped.statusCode = 502;
    wrapped.errorCode = 'OAUTH_EXCHANGE_FAILED';
    throw wrapped;
  }
}

function mapCellsToObject(headers, cells) {
  const row = {};
  for (let i = 0; i < headers.length; i += 1) {
    const key = headers[i]?.name || `col_${i}`;
    row[key] = cells?.[i]?.value ?? '0';
  }
  return row;
}

function toNumber(val) {
  const n = Number(val);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Fetches live earnings and performance metrics from the Google AdSense Management API v2.
 */
async function getAdSenseReport({ range = 'LAST_7_DAYS' } = {}) {
  const creds = await resolveAdSenseCredentials();
  const status = await getAdSenseConfigStatus();
  const normalizedRange = SUPPORTED_DATE_RANGES.has(String(range || '').toUpperCase())
    ? String(range).toUpperCase()
    : 'LAST_7_DAYS';

  if (!creds.configured) {
    return {
      ok: true,
      configured: false,
      range: normalizedRange,
      publisherId: creds.publisherId,
      accountName: creds.accountName,
      missingFields: creds.missingFields,
      missingEnvVars: creds.missingEnvVars,
      credentialSources: creds.sources,
      maskedRefreshToken: status.maskedRefreshToken,
      setupSteps: SETUP_STEPS,
      summary: null,
      metrics: null,
      dailyBreakdown: [],
      fetchedAt: new Date().toISOString(),
    };
  }

  const metrics = [
    'ESTIMATED_EARNINGS',
    'PAGE_VIEWS',
    'IMPRESSIONS',
    'CLICKS',
    'PAGE_VIEWS_CTR',
    'PAGE_VIEWS_RPM',
    'IMPRESSIONS_RPM',
  ];

  const params = new URLSearchParams();
  params.set('dateRange', normalizedRange);
  params.set('currencyCode', 'USD');
  params.set('reportingTimeZone', 'ACCOUNT_TIME_ZONE');
  params.append('dimensions', 'DATE');
  metrics.forEach((metric) => params.append('metrics', metric));

  const url = `${ADSENSE_API_BASE}/${creds.accountName}/reports:generate?${params.toString()}`;

  const executeApiCall = async (forceRefresh = false) => {
    const accessToken = await getAccessToken(creds, { forceRefresh });
    return axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
      timeout: 20000,
    });
  };

  try {
    let response;
    try {
      response = await executeApiCall(false);
    } catch (firstErr) {
      // Retry once with a fresh OAuth access token if the cached token was rejected (HTTP 401).
      if (firstErr.response?.status === 401) {
        clearTokenCache();
        response = await executeApiCall(true);
      } else {
        throw firstErr;
      }
    }

    const payload = response.data || {};
    const headers = Array.isArray(payload.headers) ? payload.headers : [];
    const totalCells = payload.totals?.cells || [];
    const totalsMap = mapCellsToObject(headers, totalCells);

    const estimatedEarningsUsd = Number(toNumber(totalsMap.ESTIMATED_EARNINGS).toFixed(2));
    const pageViews = Math.round(toNumber(totalsMap.PAGE_VIEWS));
    const impressions = Math.round(toNumber(totalsMap.IMPRESSIONS));
    const clicks = Math.round(toNumber(totalsMap.CLICKS));
    const pageViewsCtrPct = Number((toNumber(totalsMap.PAGE_VIEWS_CTR) * 100).toFixed(2));
    const pageViewsRpmUsd = Number(toNumber(totalsMap.PAGE_VIEWS_RPM).toFixed(2));
    const impressionsRpmUsd = Number(toNumber(totalsMap.IMPRESSIONS_RPM).toFixed(2));

    const dailyBreakdown = (Array.isArray(payload.rows) ? payload.rows : [])
      .map((entry) => {
        const mapped = mapCellsToObject(headers, entry.cells || []);
        return {
          date: mapped.DATE || '',
          estimatedEarningsUsd: Number(toNumber(mapped.ESTIMATED_EARNINGS).toFixed(2)),
          pageViews: Math.round(toNumber(mapped.PAGE_VIEWS)),
          impressions: Math.round(toNumber(mapped.IMPRESSIONS)),
          clicks: Math.round(toNumber(mapped.CLICKS)),
          ctrPct: Number((toNumber(mapped.PAGE_VIEWS_CTR) * 100).toFixed(2)),
          rpmUsd: Number(
            toNumber(mapped.PAGE_VIEWS_RPM || mapped.IMPRESSIONS_RPM).toFixed(2)
          ),
        };
      })
      .reverse();

    const summary = {
      currency: 'USD',
      estimatedEarningsUsd,
      pageViews,
      impressions,
      clicks,
      ctrPct: pageViewsCtrPct,
      pageViewsRpmUsd,
      impressionsRpmUsd,
      rpmUsd: pageViewsRpmUsd || impressionsRpmUsd,
    };

    return {
      ok: true,
      configured: true,
      range: normalizedRange,
      publisherId: creds.publisherId,
      accountName: creds.accountName,
      credentialSources: creds.sources,
      startDate: payload.startDate || null,
      endDate: payload.endDate || null,
      summary,
      metrics: {
        estimatedEarnings: estimatedEarningsUsd,
        currency: 'USD',
        pageViews,
        impressions,
        clicks,
        ctr: pageViewsCtrPct,
        rpm: summary.rpmUsd,
        impressionsRpm: impressionsRpmUsd,
      },
      dailyBreakdown,
      warnings: Array.isArray(payload.warnings) ? payload.warnings : [],
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    if (err.errorCode) {
      throw err;
    }

    const httpStatus = err.response?.status;
    if (httpStatus === 401) {
      clearTokenCache();
      const wrapped = new Error(
        'Google AdSense rejected the OAuth access token. Your Refresh Token may be expired or revoked—please generate a new Refresh Token and save it.'
      );
      wrapped.statusCode = 401;
      wrapped.errorCode = 'INVALID_OR_EXPIRED_TOKEN';
      throw wrapped;
    }

    if (httpStatus === 403) {
      const apiMsg = err.response?.data?.error?.message || 'Permission denied.';
      const wrapped = new Error(
        `Google AdSense API access denied: ${apiMsg} Ensure the AdSense Management API is enabled in Google Cloud Console and the token belongs to the AdSense account owner.`
      );
      wrapped.statusCode = 403;
      wrapped.errorCode = 'PERMISSION_DENIED';
      throw wrapped;
    }

    if (httpStatus === 404) {
      const wrapped = new Error(
        `AdSense account "${creds.accountName}" was not found. Double-check your AdSense Publisher ID (e.g., ca-pub-3832602020908549).`
      );
      wrapped.statusCode = 404;
      wrapped.errorCode = 'ACCOUNT_NOT_FOUND';
      throw wrapped;
    }

    const apiMessage =
      err.response?.data?.error?.message ||
      err.response?.data?.message ||
      err.message ||
      'Unable to reach Google AdSense Management API v2.';
    const wrapped = new Error(`Google AdSense API error: ${apiMessage}`);
    wrapped.statusCode = 502;
    wrapped.errorCode = 'ADSENSE_API_ERROR';
    throw wrapped;
  }
}

module.exports = {
  encryptSecret,
  decryptSecret,
  maskSecret,
  clearTokenCache,
  normalizeAccountName,
  normalizePublisherId,
  resolveAdSenseCredentials,
  getAdSenseConfigStatus,
  saveAdSenseSettings,
  getAccessToken,
  getAdSenseReport,
  getAdSenseStats: getAdSenseReport,
};
