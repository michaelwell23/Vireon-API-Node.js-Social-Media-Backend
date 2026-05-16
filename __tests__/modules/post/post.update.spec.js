const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('PUT /posts/:id', () => {
  it('should update a post with new data and image', async () => {
    const { token } = await auth();

    const createResponse = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Salto')
      .field('description', 'Post original')
      .field('hashtags', '#test')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    expect(createResponse.status).toBe(201);

    const postId = createResponse.body.id;

    const updateResponse = await request(app)
      .put(`/posts/${postId}`)
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'São Paulo')
      .field('description', 'Post atualizado')
      .field('hashtags', '#updated')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body).toHaveProperty('id');
    expect(updateResponse.body.description).toBe('Post atualizado');
    expect(updateResponse.body.place).toBe('São Paulo');
    expect(updateResponse.body.hashtags).toBe('#updated');
    expect(updateResponse.body).toHaveProperty('image');
  });
});
