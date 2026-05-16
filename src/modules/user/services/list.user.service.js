const UserRepository = require('../repositories/user.repository');

class ListUserService {
  async execute() {
    const users = await UserRepository.findAll();

    return users.map(({ password_hash, ...user }) => user);
  }
}

module.exports = new ListUserService();
