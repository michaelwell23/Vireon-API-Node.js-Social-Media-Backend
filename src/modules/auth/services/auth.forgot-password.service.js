const crypto = require('node:crypto');

const userRepository = require('../../user/repositories/user.repository');

const passwordResetRepository = require('../repositories/password-reset.repository');

const {
  generatePasswordResetToken,
} = require('../providers/password-reset-token.provider');

const { sendMail } = require('../providers/send.mail.provider');

const {
  forgotPasswordTemplate,
} = require('../providers/templates/forgot-password.template');

async function forgotPasswordService(email) {
  const user = await userRepository.findByEmail(email);

  /**
   * Proteção contra enumeração
   */
  if (!user) {
    return;
  }

  /**
   * Remove tokens antigos
   */
  await passwordResetRepository.deleteByUserId(user.id);

  /**
   * Gera token seguro
   */
  const { token, tokenHash } = generatePasswordResetToken();

  /**
   * Expiração
   */
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  /**
   * Salva token
   */
  await passwordResetRepository.create({
    id: crypto.randomUUID(),

    user_id: user.id,

    token_hash: tokenHash,

    expires_at: expiresAt,
  });

  /**
   * Link de reset
   */
  const resetLink = `${process.env.APP_URL}/reset-password?token=${token}`;

  /**
   * Envia email
   */
  await sendMail({
    to: user.email,

    subject: 'Password recovery',

    html: forgotPasswordTemplate(resetLink),
  });
}

module.exports = {
  forgotPasswordService,
};
