const db = require('../../../shared/database/database');

class FollowRepository {
  async find(followerId, followingId) {
    return db('user_follows')
      .where({
        follower_id: followerId,
        following_id: followingId,
      })
      .first();
  }

  async create(data) {
    await db('user_follows').insert(data);
    return this.find(data.follower_id, data.following_id);
  }

  async delete(followerId, followingId) {
    return db('user_follows')
      .where({
        follower_id: followerId,
        following_id: followingId,
      })
      .del();
  }

  async getFollowingIds(userId) {
    const rows = await db('user_follows')
      .where({ follower_id: userId })
      .select('following_id');

    return rows.map((r) => r.following_id);
  }

  async getFollowersIds(userId) {
    const rows = await db('user_follows')
      .where({ following_id: userId })
      .select('follower_id');

    return rows.map((r) => r.follower_id);
  }
}

module.exports = new FollowRepository();
