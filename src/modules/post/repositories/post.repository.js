const db = require('../../../shared/database/database');

class PostRepository {
  async create(data) {
    await db('posts').insert(data);
    return this.findById(data.id);
  }

  async findById(id) {
    return db('posts')
      .leftJoin('post_likes', 'posts.id', 'post_likes.post_id')
      .join('users', 'posts.user_id', '=', 'users.id')
      .select(
        'posts.*',
        'users.username as user_username',
        'users.avatar as user_avatar',
      )
      .countDistinct('post_likes.id as likes_count')
      .groupBy('posts.id', 'users.id')
      .where('posts.id', id)
      .first();
  }

  async findAll() {
    return db('posts')
      .leftJoin('post_likes', 'posts.id', 'post_likes.post_id')
      .join('users', 'posts.user_id', '=', 'users.id')
      .select(
        'posts.*',
        'users.username as user_username',
        'users.avatar as user_avatar',
      )
      .countDistinct('post_likes.id as likes_count')
      .groupBy('posts.id', 'users.id')
      .orderBy('posts.created_at', 'desc');
  }

  async findByUser(userId) {
    return db('posts')
      .join('users', 'posts.user_id', '=', 'users.id')
      .select(
        'posts.*',
        'users.username as user_username',
        'users.avatar as user_avatar',
      )
      .where('posts.user_id', userId)
      .orderBy('posts.created_at', 'desc');
  }

  async update(id, data) {
    const affected = await db('posts')
      .where({ id })
      .update({
        ...data,
        updated_at: db.fn.now(),
      });

    if (!affected) {
      return null;
    }

    return db('posts')
      .join('users', 'posts.user_id', '=', 'users.id')
      .select(
        'posts.*',
        'users.username as user_username',
        'users.avatar as user_avatar',
      )
      .where('posts.id', id)
      .first();
  }

  async delete(id) {
    return db('posts').where({ id }).del();
  }

  async findFeedByUsers(userIds) {
    return db('posts')
      .whereIn('user_id', userIds)
      .orderBy('created_at', 'desc');
  }

  async findFeedPaginated(userIds, cursor, limit = 10) {
    let query = db('posts')
      .join('users', 'posts.user_id', '=', 'users.id')
      .whereIn('posts.user_id', userIds)
      .select(
        'posts.*',
        'users.username as user_username',
        'users.avatar as user_avatar',
        db.raw(`
        (
          SELECT COUNT(*)
          FROM post_likes
          WHERE post_likes.post_id = posts.id
        ) as likes_count
      `),
      )
      .orderBy('posts.created_at', 'desc')
      .orderBy('posts.id', 'desc')
      .limit(limit);

    if (cursor) {
      const { created_at, id } = cursor;

      query = query.where((qb) => {
        qb.where('posts.created_at', '<', created_at).orWhere((sub) => {
          sub
            .where('posts.created_at', '=', created_at)
            .andWhere('posts.id', '<', id);
        });
      });
    }

    return query;
  }
}

module.exports = new PostRepository();
