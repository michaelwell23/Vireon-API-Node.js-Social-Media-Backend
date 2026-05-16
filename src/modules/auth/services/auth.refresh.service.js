const { randomUUID } = require('crypto');
const AppError = require('../../../shared/errors/AppError');
const AuthTokenProvider = require('../providers/auth.token.provider');
const AuthTokenRepository = require('../repositories/auth.token.repository');

class AuthRefreshService {
  async execute(refreshToken) {
    const stored = await AuthTokenRepository.findByToken(refreshToken);

    if (!stored) {
      throw new AppError('Invalid refresh token', 401);
    }

    // tentativa de reuse
    if (stored.revoked) {
      await AuthTokenRepository.revokeAllByUser(stored.user_id);
      throw new AppError('Token reuse detected', 401);
    }

    if (new Date(stored.expires_at) < new Date()) {
      throw new AppError('Refresh token expired', 401);
    }

    let payload;

    try {
      payload = AuthTokenProvider.verifyRefreshToken(refreshToken);
    } catch {
      throw new AppError('Invalid refresh token', 401);
    }

    const newAccessToken = AuthTokenProvider.generateAccessToken({
      id: payload.id,
    });

    const newRefreshToken = AuthTokenProvider.generateRefreshToken({
      id: payload.id,
    });

    // revoga antigo e vincula novo
    await AuthTokenRepository.revoke(refreshToken, newRefreshToken);

    await AuthTokenRepository.create({
      id: randomUUID(),
      user_id: payload.id,
      token: newRefreshToken,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }
}

module.exports = new AuthRefreshService();
