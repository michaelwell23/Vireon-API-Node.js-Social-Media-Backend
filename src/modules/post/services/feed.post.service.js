const PostRepository = require('../repositories/post.repository');
const FollowRepository = require('../../follow/repositories/follow.repository');
const cacheProvider = require('../../../shared/providers/cache.provider');

const { buildFeedCacheKey } = require('../../../shared/utils/feed.cache.key');

class FeedPostService {
  async execute(userId, { cursor, limit = 10 }) {
    const cacheKey = buildFeedCacheKey(userId, cursor, limit);

    const cachedFeed = await cacheProvider.get(cacheKey);

    if (cachedFeed) {
      return JSON.parse(cachedFeed);
    }

    const followingIds = await FollowRepository.getFollowingIds(userId);
    const userIds = [userId, ...followingIds];

    const posts = await PostRepository.findFeedPaginated(
      userIds,
      cursor,
      limit,
    );

    const normalized = posts.map((post) => ({
      ...post,
      likes_count: Number(post.likes_count),
    }));

    const nextCursor =
      normalized.length > 0
        ? {
            created_at: normalized[normalized.length - 1].created_at,
            id: normalized[normalized.length - 1].id,
          }
        : null;

    const payload = {
      data: normalized,
      nextCursor,
    };

    await cacheProvider.set(cacheKey, JSON.stringify(payload), 60);

    return payload;
  }
}

module.exports = new FeedPostService();
