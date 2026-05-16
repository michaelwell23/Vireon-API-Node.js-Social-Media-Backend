const bcrypt = require('bcryptjs');
const { randomUUID } = require('crypto');

const UserRepository = require('../../user/repositories/user.repository');
const AuthTokenRepository = require('../repositories/auth.token.repository');

const AuthTokenProvider = require('../providers/auth.token.provider');

const AppError = require('../../../shared/errors/AppError');

const MAX_ATTEMPTS = 5;
const LOCK_TIME = 15 * 60 * 1000;

class AuthLoginService {
  async execute({ email, password }) {
    const user = await UserRepository.findByEmail(email);

    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    if (user.lock_until && new Date(user.lock_until) > new Date()) {
      throw new AppError('Account temporarily locked', 423);
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      await UserRepository.incrementLoginAttempts(user.id);

      const updatedUser = await UserRepository.findById(user.id);

      if (updatedUser.login_attempts >= MAX_ATTEMPTS) {
        const lockUntil = new Date(Date.now() + LOCK_TIME);

        await UserRepository.lockUser(user.id, lockUntil);
      }

      throw new AppError('Invalid credentials', 401);
    }

    await UserRepository.resetLoginAttempts(user.id);

    const accessToken = AuthTokenProvider.generateAccessToken({
      id: user.id,
    });

    const refreshToken = AuthTokenProvider.generateRefreshToken({
      id: user.id,
    });

    await AuthTokenRepository.create({
      id: randomUUID(),
      user_id: user.id,
      token: refreshToken,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        fullname: user.fullname,
      },
    };
  }
}

module.exports = new AuthLoginService();
