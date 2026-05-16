const { z } = require('zod');

module.exports = z.object({
  refreshToken: z.string(),
});
