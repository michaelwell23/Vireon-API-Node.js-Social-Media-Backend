function buildFeedCacheKey(userId, cursor, limit) {
  const cursorKey = cursor ? `${cursor.created_at}:${cursor.id}` : 'start';

  return `feed:${userId}:${limit}:${cursorKey}`;
}

module.exports = {
  buildFeedCacheKey,
};
