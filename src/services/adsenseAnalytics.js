const axios = require('axios');

const ADSENSE_PUBLISHER_DEFAULT = 'ca-pub-3832602020908549';
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const ADSENSE_API_BASE = 'https://adsense.googleapis.com/v2';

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
};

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

function getAdSenseConfigStatus() {
  const clientId = String(process.env.GOOGLE_ADSENSE_CLIENT_ID || '').trim();
  const clientSecret = String(process.env.GOOGLE_ADSENSE_CLIENT_SECRET || '').trim();
  const refreshToken = String(process.env.GOOGLE_ADSENSE_REFRESH_TOKEN || '').trim();
  const rawAccountId = String(
    process.env.GOOGLE_ADSENSE_ACCOUNT_ID || ADSENSE_PUBLISHER_DEFAULT
  ).trim();
  const accountName = normalizeAccountName(rawAccountId);

  const missingEnvVars = [];
  if (!clientId) missingEnvVars.push('GOOGLE_ADSENSE_CLIENT_ID');
  if (!clientSecret) missingEnvVars.push('GOOGLE_ADSENSE_CLIENT_SECRET');
  if (!refreshToken) missingEnvVars.push('GOOGLE_ADSENSE_REFRESH_TOKEN');
  if (!accountName) missingEnvVars.push('GOOGLE_ADSENSE_ACCOUNT_ID');

  return {
    configured: missingEnvVars.length === 0,
    publisherId: ADSENSE_PUBLISHER_DEFAULT,
    accountName,
    missingEnvVars,
    setupSteps: [
      'Open Google Cloud Console and enable the "AdSense Management API" (v2).',
      'Create an OAuth 2.0 Client ID (Web Application or Desktop) and authorize scope https://www.googleapis.com/auth/adsense.readonly with your AdSense owner Google account.',
      'Generate a long-lived OAuth 2.0 Refresh Token (for example via Google OAuth 2.0 Playground with your Client ID & Client Secret).',
      'Add GOOGLE_ADSENSE_CLIENT_ID, GOOGLE_ADSENSE_CLIENT_SECRET, GOOGLE_ADSENSE_REFRESH_TOKEN, and GOOGLE_ADSENSE_ACCOUNT_ID=pub-3832602020908549 to your backend Render environment variables and restart the server.',
    ],
  };
}

async function getAccessToken() {
  const now = Date.now();
  if (cachedToken.accessToken && cachedToken.expiresAt - 60_000 > now) {
    return cachedToken.accessToken;
  }

  const clientId = String(process.env.GOOGLE_ADSENSE_CLIENT_ID || '').trim();
  const clientSecret = String(process.env.GOOGLE_ADSENSE_CLIENT_SECRET || '').trim();
  const refreshToken = String(process.env.GOOGLE_ADSENSE_REFRESH_TOKEN || '').trim();

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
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
      throw new Error('Google OAuth token response did not include an access token.');
    }

    cachedToken = {
      accessToken,
      expiresAt: Date.now() + expiresInSec * 1000,
    };
    return accessToken;
  } catch (err) {
    const oauthErr = err.response?.data?.error_description || err.response?.data?.error || err.message;
    const wrapped = new Error(
      `Google AdSense OAuth token exchange failed: ${oauthErr}. Verify GOOGLE_ADSENSE_CLIENT_ID, GOOGLE_ADSENSE_CLIENT_SECRET, and GOOGLE_ADSENSE_REFRESH_TOKEN.`
    );
    wrapped.statusCode = 502;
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

async function getAdSenseReport({ range = 'LAST_7_DAYS' } = {}) {
  const status = getAdSenseConfigStatus();
  const normalizedRange = SUPPORTED_DATE_RANGES.has(String(range || '').toUpperCase())
    ? String(range).toUpperCase()
    : 'LAST_7_DAYS';

  if (!status.configured) {
    return {
      ok: true,
      configured: false,
      range: normalizedRange,
      publisherId: status.publisherId,
      accountName: status.accountName,
      missingEnvVars: status.missingEnvVars,
      setupSteps: status.setupSteps,
      summary: null,
      dailyBreakdown: [],
      fetchedAt: new Date().toISOString(),
    };
  }

  const accessToken = await getAccessToken();

  const metrics = [
    'ESTIMATED_EARNINGS',
    'IMPRESSIONS',
    'CLICKS',
    'PAGE_VIEWS',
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

  const url = `${ADSENSE_API_BASE}/${status.accountName}/reports:generate?${params.toString()}`;

  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
      timeout: 20000,
    });

    const payload = response.data || {};
    const headers = Array.isArray(payload.headers) ? payload.headers : [];
    const totalCells = payload.totals?.cells || [];
    const totalsMap = mapCellsToObject(headers, totalCells);

    const estimatedEarningsUsd = Number(toNumber(totalsMap.ESTIMATED_EARNINGS).toFixed(2));
    const impressions = Math.round(toNumber(totalsMap.IMPRESSIONS));
    const clicks = Math.round(toNumber(totalsMap.CLICKS));
    const pageViews = Math.round(toNumber(totalsMap.PAGE_VIEWS));
    const pageViewsCtrPct = Number((toNumber(totalsMap.PAGE_VIEWS_CTR) * 100).toFixed(2));
    const pageViewsRpmUsd = Number(toNumber(totalsMap.PAGE_VIEWS_RPM).toFixed(2));
    const impressionsRpmUsd = Number(toNumber(totalsMap.IMPRESSIONS_RPM).toFixed(2));

    const dailyBreakdown = (Array.isArray(payload.rows) ? payload.rows : [])
      .map((entry) => {
        const mapped = mapCellsToObject(headers, entry.cells || []);
        return {
          date: mapped.DATE || '',
          estimatedEarningsUsd: Number(toNumber(mapped.ESTIMATED_EARNINGS).toFixed(2)),
          impressions: Math.round(toNumber(mapped.IMPRESSIONS)),
          clicks: Math.round(toNumber(mapped.CLICKS)),
          pageViews: Math.round(toNumber(mapped.PAGE_VIEWS)),
          ctrPct: Number((toNumber(mapped.PAGE_VIEWS_CTR) * 100).toFixed(2)),
          rpmUsd: Number(
            toNumber(mapped.PAGE_VIEWS_RPM || mapped.IMPRESSIONS_RPM).toFixed(2)
          ),
        };
      })
      .reverse();

    return {
      ok: true,
      configured: true,
      range: normalizedRange,
      publisherId: status.publisherId,
      accountName: status.accountName,
      startDate: payload.startDate || null,
      endDate: payload.endDate || null,
      summary: {
        currency: 'USD',
        estimatedEarningsUsd,
        impressions,
        clicks,
        pageViews,
        ctrPct: pageViewsCtrPct,
        pageViewsRpmUsd,
        impressionsRpmUsd,
      },
      dailyBreakdown,
      warnings: Array.isArray(payload.warnings) ? payload.warnings : [],
      fetchedAt: new Date().toISOString(),
    };
  } catch (err) {
    // Clear cached token on 401 so the next request forces a fresh token exchange.
    if (err.response?.status === 401) {
      cachedToken = { accessToken: '', expiresAt: 0 };
    }
    const apiMessage =
      err.response?.data?.error?.message ||
      err.response?.data?.message ||
      err.message ||
      'Unable to reach Google AdSense Management API v2.';
    const wrapped = new Error(`Google AdSense API error: ${apiMessage}`);
    wrapped.statusCode = err.response?.status === 403 ? 403 : 502;
    throw wrapped;
  }
}

module.exports = {
  normalizeAccountName,
  getAdSenseConfigStatus,
  getAdSenseReport,
};
