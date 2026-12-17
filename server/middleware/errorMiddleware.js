
const notFound = (req, res, next) => {
  const error = new Error(
    `Route not found: ${req.originalUrl}`
  );

  res.status(404);
  next(error);
};

const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || res.statusCode || 500;
  let message = error.message || "Internal server error";

  // Mongoose validation errors
  if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Database validation failed";
  }

  // Invalid MongoDB ObjectId
  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid data identifier";
  }

  // Duplicate MongoDB values
  if (error.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists";
  }

  // Invalid JSON request body
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    "body" in error
  ) {
    statusCode = 400;
    message = "Invalid JSON request body";
  }

  // Do not expose internal errors to clients
  if (statusCode >= 500) {
    console.error(error);
    message = "Internal server error";
  }

  return res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = {
  notFound,
  errorHandler
};