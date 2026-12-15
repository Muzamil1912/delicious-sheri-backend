function notFound(req, res) {
  res.status(404).json({
    error: 'The requested action or page could not be found. Please refresh and try again.',
    friendlyTitle: 'Action Not Found',
    code: 'NOT_FOUND',
  });
}

// Human-readable error translator — never leak raw ORM, database, or technical code dumps to standard views.
function translateErrorMessage(err) {
  const raw = String(err?.message || '');
  const code = err?.code;

  if (code === 'P2023') {
    return { status: 400, error: 'Some reference details look outdated or incomplete. Please refresh the page and try again.' };
  }
  if (code === 'P2025') {
    return { status: 404, error: 'We could not find that item—it may have been removed or already completed.' };
  }
  if (code === 'P2002') {
    return { status: 409, error: 'An entry with those exact details already exists. Please use a unique value.' };
  }
  if (err?.name === 'PrismaClientValidationError') {
    return { status: 400, error: 'Some details in your request were missing or formatted unexpectedly. Please review your form and try again.' };
  }
  if (err?.name === 'ZodError' && Array.isArray(err?.errors) && err.errors.length) {
    return { status: 400, error: err.errors[0].message || 'Please check the highlighted input fields and try again.' };
  }
  if (/ECONNREFUSED|ENOTFOUND|ETIMEDOUT|socket hang up|network/i.test(raw)) {
    return { status: 503, error: 'A connected service is temporarily unreachable. Your request is safe—please retry in a few seconds.' };
  }
  if (/jwt|token|unauthorized/i.test(raw) && (err?.status === 401 || err?.name === 'JsonWebTokenError' || err?.name === 'TokenExpiredError')) {
    return { status: 401, error: 'Your session has expired for security. Please sign in again to continue.' };
  }
  if (/Insufficient|balance/i.test(raw)) {
    return { status: 400, error: raw };
  }

  const status = Number(err?.status) || 500;
  if (status >= 500) {
    return {
      status,
      error: 'Something took longer than expected on our server. Please wait a moment and try again—no data was lost.',
    };
  }
  return {
    status,
    error: raw || 'Unable to complete your request right now. Please try again.',
  };
}

function errorHandler(err, req, res, next) {
  console.error('[API Error]', err?.message || err);
  const translated = translateErrorMessage(err);
  res.status(translated.status).json({
    ok: false,
    error: translated.error,
    friendly: true,
  });
}

module.exports = { notFound, errorHandler, translateErrorMessage };
