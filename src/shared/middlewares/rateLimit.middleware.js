const rateLimit = require('express-rate-limit');
const { RedisStore } = require('rate-limit-redis');
const Redis = require('ioredis');

const redisClient = new Redis(process.env.REDIS_URL);

function createRateLimiter({ windowMs, max, prefix }) {
  return rateLimit({
    store: new RedisStore({
      sendCommand: (...args) => redisClient.call(...args),
    }),

    windowMs,
    max,

    standardHeaders: true,
    legacyHeaders: false,

    keyGenerator: (req) => {
      const ip = rateLimit.ipKeyGenerator(req.ip);
      const email = req.body?.email || 'unknown';

      return `${prefix}:${ip}:${email}`;
    },

    handler: (req, res) => {
      return res.status(429).json({
        message: 'Too many attempts, try again later',
      });
    },
  });
}

module.exports = {
  createRateLimiter,
};
