const request = require('supertest');

const app = require('../../../src/app');

describe('Reset password', () => {
  it('should fail with invalid token', async () => {
    const response = await request(app).post('/auth/reset-password').send({
      token: 'invalid-token',
      password: '12345678',
    });

    expect(response.status).toBe(400);
  });
});
