const AppError = require('../../../shared/errors/AppError');
const TokenRepository = require('../repositories/auth.token.repository');

class AuthLogoutService {
  async execute(refreshToken) {
    const token = await TokenRepository.findByToken(refreshToken);

    if (!token) {
      throw new AppError('Invalid refresh token', 401);
    }

    await TokenRepository.deleteByToken(refreshToken);

    return;
  }
}

module.exports = new AuthLogoutService();
