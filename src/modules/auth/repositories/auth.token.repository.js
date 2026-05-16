const db = require('../../../shared/database/database');

class AuthTokenRepository {
  async create(data) {
    await db('refresh_tokens').insert(data);
    return data;
  }

  async findByToken(token) {
    return db('refresh_tokens').where({ token }).first();
  }

  async revoke(token, replacedBy = null) {
    return db('refresh_tokens').where({ token }).update({
      revoked: true,
      revoked_at: db.fn.now(),
      replaced_by_token: replacedBy,
    });
  }

  async revokeAllByUser(userId) {
    return db('refresh_tokens').where({ user_id: userId }).update({
      revoked: true,
      revoked_at: db.fn.now(),
    });
  }
}

module.exports = new AuthTokenRepository();
