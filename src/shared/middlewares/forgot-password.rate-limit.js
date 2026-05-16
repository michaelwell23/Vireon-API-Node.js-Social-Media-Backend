const rateLimit = require('express-rate-limit');

const forgotPasswordRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 5,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    message: 'Too many recovery attempts. Try again later.',
  },
});

module.exports = {
  forgotPasswordRateLimit,
};
