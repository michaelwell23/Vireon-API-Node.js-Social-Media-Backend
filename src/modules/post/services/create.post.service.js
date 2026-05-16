const { randomUUID } = require('crypto');

const PostRepository = require('../repositories/post.repository');
const FollowRepository = require('../../follow/repositories/follow.repository');

const {
  invalidateFeedCacheForUsers,
} = require('../../../shared/utils/feed.cache.invalidate');

class CreatePostService {
  async execute(data) {
    const postData = {
      id: randomUUID(),
      ...data,
    };

    const post = await PostRepository.create(postData);

    const followers = await FollowRepository.getFollowersIds(data.user_id);

    await invalidateFeedCacheForUsers([data.user_id, ...followers]);

    return post;
  }
}

module.exports = new CreatePostService();
