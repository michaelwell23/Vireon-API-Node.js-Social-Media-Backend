const Redis = require('ioredis');

class CacheProvider {
  constructor() {
    this.client = new Redis(process.env.REDIS_URL);
  }

  async get(key) {
    return this.client.get(key);
  }

  async set(key, value, ttlSeconds = 60) {
    return this.client.set(key, value, 'EX', ttlSeconds);
  }

  async del(key) {
    return this.client.del(key);
  }

  async delByPattern(pattern) {
    let cursor = '0';
    const keys = [];

    do {
      const [nextCursor, batch] = await this.client.scan(
        cursor,
        'MATCH',
        pattern,
        'COUNT',
        100,
      );

      cursor = nextCursor;
      keys.push(...batch);
    } while (cursor !== '0');

    if (keys.length > 0) {
      await this.client.del(keys);
    }
  }
}

module.exports = new CacheProvider();
