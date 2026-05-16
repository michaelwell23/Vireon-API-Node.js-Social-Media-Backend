const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('DELETE /posts/:id', () => {
  it('should delete a post owned by the user', async () => {
    const { token } = await auth();

    const createResponse = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Salto')
      .field('description', 'Post para deletar')
      .field('hashtags', '#delete')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    expect(createResponse.status).toBe(201);

    const postId = createResponse.body.id;

    const deleteResponse = await request(app)
      .delete(`/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteResponse.status).toBe(204);

    const getResponse = await request(app)
      .get(`/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(getResponse.status).toBe(404);
  });

  it('should not allow deleting a post from another user', async () => {
    const user1 = await auth();
    const user2 = await auth();

    expect(user1.token).toBeDefined();
    expect(user2.token).toBeDefined();

    const createResponse = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${user1.token}`)
      .field('place', 'Salto')
      .field('description', 'Post protegido')
      .field('hashtags', '#secure')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    expect(createResponse.status).toBe(201);

    const postId = createResponse.body.id;

    const deleteResponse = await request(app)
      .delete(`/posts/${postId}`)
      .set('Authorization', `Bearer ${user2.token}`);

    expect(deleteResponse.status).toBe(403);
  });
});
