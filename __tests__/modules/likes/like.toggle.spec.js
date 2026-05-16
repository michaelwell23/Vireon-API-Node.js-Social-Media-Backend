const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('POST /:postId/like', () => {
  it('should like and unlike a post (toggle)', async () => {
    const { token } = await auth();

    const createPost = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Salto')
      .field('description', 'Post para like')
      .field('hashtags', '#like')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const postId = createPost.body.id;

    const likeResponse = await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);

    expect(likeResponse.status).toBe(200);
    expect(likeResponse.body.liked).toBe(true);

    const unlikeResponse = await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);

    expect(unlikeResponse.status).toBe(200);
    expect(unlikeResponse.body.liked).toBe(false);
  });

  it('should not allow like without authentication', async () => {
    const response = await request(app).post('/posts/any-id/like');

    expect(response.status).toBe(401);
  });

  it('should return 404 when liking non-existing post', async () => {
    const { token } = await auth();

    const response = await request(app)
      .post('/posts/00000000-0000-0000-0000-000000000000/like')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
  });

  it('should not duplicate likes for same user', async () => {
    const { token } = await auth();

    const createPost = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Salto')
      .field('description', 'Post duplicado')
      .field('hashtags', '#dup')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const postId = createPost.body.id;

    await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);

    await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);

    const response = await request(app)
      .post(`/posts/${postId}/like`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.body.liked).toBe(true);
  });
});
