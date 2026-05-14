
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    error: err.message || 'Error interno del servidor',
    stack: err.stack,
    details: err,
    code: err.code,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
}

module.exports = errorHandler;
