const {
  forgotPasswordSchema,
} = require('../schemas/auth.forgot-password.schema');

const {
  forgotPasswordService,
} = require('../services/auth.forgot-password.service');

async function forgotPasswordController(request, response) {
  const { email } = forgotPasswordSchema.parse(request.body);

  await forgotPasswordService(email);

  return response.status(200).json({
    message: 'If the account exists, a recovery email was sent.',
  });
}

module.exports = {
  forgotPasswordController,
};
