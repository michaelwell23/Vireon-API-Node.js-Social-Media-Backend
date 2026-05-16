const {
  resetPasswordSchema,
} = require('../schemas/auth.reset-password.schema');

const {
  resetPasswordService,
} = require('../services/auth.reset-password.service');

async function resetPasswordController(request, response) {
  const data = resetPasswordSchema.parse(request.body);

  await resetPasswordService(data);

  return response.status(200).json({
    message: 'Password updated successfully',
  });
}

module.exports = {
  resetPasswordController,
};
