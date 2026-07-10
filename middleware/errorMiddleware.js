class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = String(statusCode).startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const notFound = (req, res, next) => {
  const error = new ApiError('Route not found: ' + req.originalUrl, 404);
  next(error);
};

const globalErrorHandler = (err, req, res, next) => {
  let error = err;
  error.statusCode = error.statusCode || 500;
  error.status = error.status || 'error';

  if (error.name === 'CastError') {
    error = new ApiError('Invalid ' + error.path + ': ' + error.value, 400);
  }

  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    error = new ApiError('Duplicate value for field: ' + field, 400);
  }

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((val) => val.message);
    error = new ApiError(messages.join(', '), 400);
  }

  res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
  });
};

module.exports = { ApiError, notFound, globalErrorHandler };
