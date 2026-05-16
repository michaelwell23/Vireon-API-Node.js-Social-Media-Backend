const UserRepository = require('../repositories/user.repository');

const storageProvider = require('../../../shared/providers/storage.provider');
const AppError = require('../../../shared/errors/AppError');

class UpdateUserService {
  async execute(id, data) {
    const existingUser = await UserRepository.findById(id);

    if (!existingUser) {
      throw new AppError('User not found', 404);
    }

    if (data.avatar && existingUser.avatar) {
      await storageProvider.delete(existingUser.avatar);
    }

    return UserRepository.update(id, data);
  }
}

module.exports = new UpdateUserService();
