const request = require('supertest');

const app = require('../../../src/app');

describe('Forgot password', () => {
  it('should return success response', async () => {
    const response = await request(app).post('/auth/forgot-password').send({
      email: 'test@test.com',
    });

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      message: 'If the account exists, a recovery email was sent.',
    });
  });
});
