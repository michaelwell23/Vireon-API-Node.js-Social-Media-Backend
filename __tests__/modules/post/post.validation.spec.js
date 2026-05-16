const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('Post validation', () => {
  it('should fail when required fields are missing', async () => {
    const { token } = await auth();

    const response = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Salto');

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('message');
  });

  it('should fail when description is missing', async () => {
    const { token } = await auth();

    const response = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Salto')
      .field('hashtags', '#test');

    expect(response.status).toBe(400);
  });

  it('should fail when updating with invalid payload', async () => {
    const { token } = await auth();

    const response = await request(app)
      .put('/posts/invalid-id')
      .set('Authorization', `Bearer ${token}`)
      .send(null);

    expect(response.status).toBe(400);
  });
});
