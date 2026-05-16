const cron = require('node-cron');

const passwordResetRepository = require('../../modules/auth/repositories/password-reset.repository');

function startClearExpiredPasswordResetTokensJob() {
  cron.schedule('0 * * * *', async () => {
    try {
      await passwordResetRepository.deleteExpiredTokens();

      console.log('[CRON] Expired password reset tokens cleared');
    } catch (error) {
      console.error('[CRON ERROR] Failed to clear tokens', error);
    }
  });
}

module.exports = {
  startClearExpiredPasswordResetTokensJob,
};
