const z = require('zod');

const resetPasswordSchema = z.object({
  token: z.string().trim().min(1),

  password: z.string().min(8).max(255),
});

module.exports = {
  resetPasswordSchema,
};
