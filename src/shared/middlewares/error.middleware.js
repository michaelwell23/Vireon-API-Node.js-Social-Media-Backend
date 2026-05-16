const { ZodError } = require('zod');

module.exports = (error, req, res, next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation error',
      issues: error.issues,
    });
  }

  if (error.statusCode) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  console.error(error);

  return res.status(500).json({
    message: 'Internal server error',
  });
};
