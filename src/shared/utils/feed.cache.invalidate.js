const cacheProvider = require('../providers/cache.provider');

async function invalidateFeedCacheForUsers(userIds) {
  const uniqueIds = [...new Set(userIds)];

  const patterns = uniqueIds.map((id) => `feed:${id}:*`);

  for (const pattern of patterns) {
    await cacheProvider.delByPattern(pattern);
  }
}

module.exports = {
  invalidateFeedCacheForUsers,
};
