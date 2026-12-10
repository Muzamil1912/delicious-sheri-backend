function notFound(req, res, next) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Centralised error handler — never leak raw ORM/stack traces in production responses.
function errorHandler(err, req, res, next) {
  console.error(err);

  // Friendly handling for Prisma / MongoDB client errors
  if (err?.code === 'P2023') {
    return res.status(400).json({ error: 'Invalid record identifier supplied. Please refresh and try again.' });
  }
  if (err?.code === 'P2025') {
    return res.status(404).json({ error: 'Requested record was not found.' });
  }
  if (err?.code === 'P2002') {
    return res.status(409).json({ error: 'A duplicate record already exists.' });
  }
  if (err?.name === 'PrismaClientValidationError') {
    return res.status(400).json({ error: 'Invalid order or request details submitted. Please check your inputs and try again.' });
  }

  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
}

module.exports = { notFound, errorHandler };
