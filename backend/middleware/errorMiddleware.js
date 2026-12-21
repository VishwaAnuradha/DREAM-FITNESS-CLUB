export function notFound(req, res, next) {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
}

export function errorHandler(err, _req, res, _next) {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Internal Server Error';

  // SQL Server unique constraint violation (2627 or 2601)
  if (err.number === 2627 || err.number === 2601) {
    statusCode = 409;
    message = 'A record with this unique value already exists';
  } else if (err.number === 547) {
    statusCode = 400;
    message = 'Referenced record does not exist or is in use';
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
}
