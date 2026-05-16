const AppError = require('../.../../../../shared/errors/AppError');
const UserRepository = require('../repositories/user.repository');

class GetUserService {
  async execute(id) {
    const user = await UserRepository.findById(id);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const { password_hash, ...safeUser } = user;

    return safeUser;
  }
}

module.exports = new GetUserService();
