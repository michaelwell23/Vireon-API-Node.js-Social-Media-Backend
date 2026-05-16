const db = require('../../../shared/database/database');

class UserRepository {
  async create(data) {
    const [user] = await db('users').insert(data).returning('*');

    return user;
  }

  async findById(id) {
    return db('users').where({ id }).first();
  }

  async findByEmail(email) {
    return db('users').where({ email }).first();
  }

  async findByUsername(username) {
    return db('users').where({ username }).first();
  }

  async findAll() {
    return db('users').orderBy('created_at', 'desc');
  }

  async update(id, data) {
    await db('users')
      .where({ id })
      .update({
        ...data,
        updated_at: db.fn.now(),
      });

    return this.findById(id);
  }

  async delete(id) {
    return db('users').where({ id }).del();
  }

  async incrementLoginAttempts(userId) {
    return db('users').where({ id: userId }).increment('login_attempts', 1);
  }

  async resetLoginAttempts(userId) {
    return db('users').where({ id: userId }).update({
      login_attempts: 0,
      lock_until: null,
    });
  }

  async lockUser(userId, lockUntil) {
    return db('users').where({ id: userId }).update({
      lock_until: lockUntil,
    });
  }
}

module.exports = new UserRepository();
