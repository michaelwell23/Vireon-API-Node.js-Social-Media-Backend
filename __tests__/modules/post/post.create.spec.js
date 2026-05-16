const fs = require('fs');
const path = require('path');
const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('POST /posts', () => {
  it('should create a post with image upload', async () => {
    const { token } = await auth();

    const response = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .field('place', 'Chapada Diamantina')
      .field('description', 'Test post')
      .field('hashtags', '#test')
      .attach('image', path.resolve(__dirname, '../../files/test.jpg'));

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body).toHaveProperty('image');
  });
});
