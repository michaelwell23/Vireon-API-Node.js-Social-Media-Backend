const { createRateLimiter } = require('../middlewares/rateLimit.middleware');

const loginRateLimit = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 tentativas
  prefix: 'login',
});

module.exports = loginRateLimit;
