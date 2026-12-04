export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production';

  const payload = {
    success: false,
    error: {
      message: err.message || 'Internal server error',
      statusCode,
      ...(err.details ? { details: err.details } : {}),
      ...(!isProd && statusCode >= 500 ? { stack: err.stack } : {}),
    },
  };

  if (statusCode >= 500) {
    console.error('[WebMorph API Error]', err);
  }

  res.status(statusCode).json(payload);
}
