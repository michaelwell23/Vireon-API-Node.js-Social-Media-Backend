const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('Post authorization', () => {
  it('should fail without token', async () => {
    const response = await request(app).get('/posts');

    expect(response.status).toBe(401);
  });

  it('should fail with invalid token', async () => {
    const response = await request(app)
      .get('/posts')
      .set('Authorization', 'Bearer invalid-token');

    expect(response.status).toBe(401);
  });

  it('should not allow updating post from another user', async () => {
    const { token: tokenUser1 } = await auth();
    const { token: tokenUser2 } = await auth();

    const createResponse = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${tokenUser1}`)
      .field('place', 'Salto')
      .field('description', 'Post protegido')
      .field('hashtags', '#secure')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    const postId = createResponse.body.id;

    const updateResponse = await request(app)
      .put(`/posts/${postId}`)
      .set('Authorization', `Bearer ${tokenUser2}`)
      .field('description', 'Hack attempt');

    expect(updateResponse.status).toBe(403);
  });

  it('should return 404 for non-existing post', async () => {
    const { token } = await auth();

    const response = await request(app)
      .get('/posts/00000000-0000-0000-0000-000000000000')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
  });
});
