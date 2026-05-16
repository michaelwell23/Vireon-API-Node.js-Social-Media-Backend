const request = require('supertest');
const app = require('../../../src/app');
const auth = require('../../helpers/auth');

describe('Follow toggle', () => {
  it('should follow and unfollow a user', async () => {
    const { token: tokenUser1 } = await auth();
    const { token: tokenUser2 } = await auth();

    const user2 = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${tokenUser2}`);

    const user2Id = user2.body[0].id;

    const followResponse = await request(app)
      .post(`/follow/users/${user2Id}`)
      .set('Authorization', `Bearer ${tokenUser1}`);

    expect(followResponse.status).toBe(200);
    expect(followResponse.body.following).toBe(true);

    const unfollowResponse = await request(app)
      .post(`/follow/users/${user2Id}`)
      .set('Authorization', `Bearer ${tokenUser1}`);

    expect(unfollowResponse.status).toBe(200);
    expect(unfollowResponse.body.following).toBe(false);
  });

  it('should not allow following yourself', async () => {
    const { token, userId } = await auth();

    const response = await request(app)
      .post(`/follow/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(400);
  });

  it('should return 404 for non-existing user', async () => {
    const { token } = await auth();

    const response = await request(app)
      .post('/follow/users/00000000-0000-0000-0000-000000000000')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(404);
  });

  it('should require authentication', async () => {
    const response = await request(app).post('/follow/users/any-id');

    expect(response.status).toBe(401);
  });
});
