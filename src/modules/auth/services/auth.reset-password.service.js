const bcrypt = require('bcryptjs');

const AppError = require('../../../shared/errors/AppError');

const knex = require('../../../shared/database/database');

const userRepository = require('../../user/repositories/user.repository');

const passwordResetRepository = require('../repositories/password-reset.repository');

const authTokenRepository = require('../repositories/auth.token.repository');

async function resetPasswordService({ token, password }) {
  await knex.transaction(async (trx) => {
    const resetToken = await passwordResetRepository.findValidToken(token);

    if (!resetToken) {
      throw new AppError('Invalid or expired token', 400);
    }

    const user = await userRepository.findById(resetToken.user_id);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const passwordHash = await bcrypt.hash(
      password,
      Number(process.env.BCRYPT_ROUNDS || 10),
    );

    await trx('users')
      .where({
        id: user.id,
      })
      .update({
        password: passwordHash,
        updated_at: trx.fn.now(),
      });

    await trx('password_reset_tokens')
      .where({
        id: resetToken.id,
      })
      .update({
        used_at: trx.fn.now(),
      });

    await trx('refresh_tokens')
      .where({
        user_id: user.id,
      })
      .del();
  });
}

module.exports = {
  resetPasswordService,
};
