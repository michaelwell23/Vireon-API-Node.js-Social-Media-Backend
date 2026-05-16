const { randomUUID } = require('crypto');
const LikeToggleRepository = require('../repositories/like.toggle.repository');
const PostRepository = require('../../post/repositories/post.repository');
const AppError = require('../../../shared/errors/AppError');
const cacheProvider = require('../../../shared/providers/cache.provider');

const FollowRepository = require('../../follow/repositories/follow.repository');

const {
  invalidateFeedCacheForUsers,
} = require('../../../shared/utils/feed.cache.invalidate');

class LikeToggleService {
  async execute(userId, postId) {
    const post = await PostRepository.findById(postId);

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    const existingLike = await LikeToggleRepository.find(userId, postId);

    if (existingLike) {
      await LikeToggleRepository.delete(userId, postId);
      await cacheProvider.delByPattern('feed:*');

      return {
        liked: false,
      };
    }

    const like = await LikeToggleRepository.create({
      id: randomUUID(),
      user_id: userId,
      post_id: postId,
    });

    const followers = await FollowRepository.getFollowersIds(post.user_id);

    await invalidateFeedCacheForUsers([post.user_id, ...followers]);

    return {
      liked: true,
    };
  }
}

module.exports = new LikeToggleService();
