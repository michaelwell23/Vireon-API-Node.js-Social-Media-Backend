const { z } = require('zod');

const logoutSchema = z.object({
  refreshToken: z.string(),
});

module.exports = { logoutSchema };
