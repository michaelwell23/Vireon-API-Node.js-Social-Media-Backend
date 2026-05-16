const db = require('../../../shared/database/database');

class LikeToggleRepository {
  async find(userId, postId) {
    return db('post_likes')
      .where({
        user_id: userId,
        post_id: postId,
      })
      .first();
  }

  async create(data) {
    await db('post_likes').insert(data);
    return this.find(data.user_id, data.post_id);
  }

  async delete(userId, postId) {
    return db('post_likes')
      .where({
        user_id: userId,
        post_id: postId,
      })
      .del();
  }

  async countByPost(postId) {
    const result = await db('post_likes')
      .where({ post_id: postId })
      .count('id as total')
      .first();

    return Number(result.total);
  }
}

module.exports = new LikeToggleRepository();
