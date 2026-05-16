const UserRepository = require('../repositories/user.repository');

const storageProvider = require('../../../shared/providers/storage.provider');
const AppError = require('../../../shared/errors/AppError');

class DeleteUserService {
  async execute(id) {
    const user = await UserRepository.findById(id);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    if (user.avatar) {
      await storageProvider.delete(user.avatar);
    }

    await UserRepository.delete(id);
  }
}

module.exports = new DeleteUserService();
