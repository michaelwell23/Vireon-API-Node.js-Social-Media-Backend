const { randomUUID } = require('crypto');
const bcrypt = require('bcryptjs');
const AppError = require('../../../shared/errors/AppError');
const UserRepository = require('../repositories/user.repository');

class CreateUserService {
  async execute(data) {
    const { email, username, password, ...rest } = data;

    const emailExists = await UserRepository.findByEmail(email);
    if (emailExists) {
      throw new AppError('Email already in use', 409);
    }

    const usernameExists = await UserRepository.findByUsername(username);
    if (usernameExists) {
      throw new AppError('Username already in use', 409);
    }

    const password_hash = await bcrypt.hash(password, 10);

    const user = await UserRepository.create({
      id: randomUUID(),
      ...rest,
      email,
      username,
      password_hash,
    });

    if (!user) {
      throw new AppError('User creation failed', 500);
    }

    const { password_hash: _, ...safeUser } = user;

    return safeUser;
  }
}

module.exports = new CreateUserService();
