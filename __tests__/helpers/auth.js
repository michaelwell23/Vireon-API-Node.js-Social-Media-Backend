const request = require('supertest');
const app = require('../../src/app');

module.exports = async function auth() {
  const userData = {
    username: `user${Date.now()}`,
    fullname: 'Test User',
    email: `test${Date.now()}@mail.com`,
    password: '123456',
  };

  const createUserResponse = await request(app).post('/users').send(userData);

  if (createUserResponse.status !== 201) {
    console.log('CREATE USER ERROR:', createUserResponse.body);
  }

  const response = await request(app).post('/auth/login').send({
    email: userData.email,
    password: userData.password,
  });

  const token = response.body.accessToken;
  const userId = response.body.user.id;

  return {
    token,
    userId,
  };
};
