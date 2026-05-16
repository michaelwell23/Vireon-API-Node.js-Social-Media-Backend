const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('Feed', () => {
  it('should return posts only from followed users', async () => {
    const user1 = await auth();
    const user2 = await auth();
    const user3 = await auth();

    const postUser2 = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user2.token}`)
      .field('place', 'SP')
      .field('description', 'Post user2')
      .field('hashtags', '#u2')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const postUser3 = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user3.token}`)
      .field('place', 'RJ')
      .field('description', 'Post user3')
      .field('hashtags', '#u3')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    await request(app)
      .post(`/follow/users/${user2.userId}`)
      .set('Authorization', `Bearer ${user1.token}`);

    const feedResponse = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user1.token}`);

    expect(feedResponse.status).toBe(200);

    const descriptions = feedResponse.body.data.map((p) => p.description);

    expect(descriptions).toContain('Post user2');
    expect(descriptions).not.toContain('Post user3');
  });
});
