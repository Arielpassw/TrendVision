
function errorMiddleware(err, req, res, next) {
  console.error("Error:", err.message);

  const status = err.status || 500;

  res.status(status).json({
    success: false,
    message:
      status === 500
        ? "Error interno del servidor"
        : err.message
  });
}

module.exports = errorMiddleware;
