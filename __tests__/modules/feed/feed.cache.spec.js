const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('Feed cache', () => {
  it('should cache feed response and invalidate after new post', async () => {
    const user = await auth();

    await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user.token}`)
      .field('place', 'SP')
      .field('description', 'Post inicial')
      .field('hashtags', '#cache')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const firstFeed = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user.token}`);

    expect(firstFeed.status).toBe(200);
    expect(firstFeed.body.data.length).toBe(1);

    const secondFeed = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user.token}`);

    expect(secondFeed.body).toEqual(firstFeed.body);

    await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user.token}`)
      .field('place', 'RJ')
      .field('description', 'Post novo')
      .field('hashtags', '#invalidate')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const updatedFeed = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user.token}`);

    expect(updatedFeed.body.data.length).toBe(2);
  });

  it('should invalidate cache after like and dislike', async () => {
    const user = await auth();

    const post = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user.token}`)
      .field('place', 'SP')
      .field('description', 'Post like')
      .field('hashtags', '#like')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const postId = post.body.id;

    const feedBefore = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user.token}`);

    const getPostFromFeed = (feed, postId) =>
      feed.body.data.find((p) => p.id === postId);

    const initialPost = getPostFromFeed(feedBefore, postId);

    const initialLikes = initialPost.likes_count;

    await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${user.token}`);

    const feedAfterLike = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user.token}`);

    expect(feedAfterLike.body.data[0].likes_count).toBe(initialLikes + 1);

    await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${user.token}`);

    await new Promise((r) => setTimeout(r, 50));

    const feedAfterDislike = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user.token}`);

    expect(feedAfterDislike.body.data[0].likes_count).toBe(initialLikes);
  });

  it('should invalidate cache after follow and unfollow', async () => {
    const user1 = await auth();
    const user2 = await auth();

    await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user2.token}`)
      .field('place', 'SP')
      .field('description', 'Post user2')
      .field('hashtags', '#follow')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const feedBefore = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user1.token}`);

    const initialCount = feedBefore.body.data.length;

    await request(app)
      .post(`/follow/users/${user2.userId}`)
      .set('Authorization', `Bearer ${user1.token}`);

    const feedAfterFollow = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user1.token}`);

    expect(feedAfterFollow.body.data.length).toBeGreaterThan(initialCount);

    await request(app)
      .post(`/follow/users/${user2.userId}`)
      .set('Authorization', `Bearer ${user1.token}`);

    const feedAfterUnfollow = await request(app)
      .get('/posts/feed')
      .set('Authorization', `Bearer ${user1.token}`);

    expect(feedAfterUnfollow.body.data.length).toBe(initialCount);
  });
});
