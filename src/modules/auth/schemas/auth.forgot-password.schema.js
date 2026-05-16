const z = require('zod');

const forgotPasswordSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
});

module.exports = {
  forgotPasswordSchema,
};
