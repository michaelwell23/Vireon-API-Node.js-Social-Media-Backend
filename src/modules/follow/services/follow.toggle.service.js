const { randomUUID } = require('crypto');
const AppError = require('../../../shared/errors/AppError');
const FollowRepository = require('../repositories/follow.repository');
const UserRepository = require('../../user/repositories/user.repository');
const cacheProvider = require('../../../shared/providers/cache.provider');

class FollowToggleService {
  async execute(followerId, followingId) {
    if (followerId === followingId) {
      throw new AppError('You cannot follow yourself', 400);
    }

    const userExists = await UserRepository.findById(followingId);

    if (!userExists) {
      throw new AppError('User not found', 404);
    }

    const exists = await FollowRepository.find(followerId, followingId);

    if (exists) {
      await FollowRepository.delete(followerId, followingId);
      await cacheProvider.delByPattern('feed:*');

      return { following: false };
    }

    const follow = await FollowRepository.create({
      id: randomUUID(),
      follower_id: followerId,
      following_id: followingId,
    });

    await cacheProvider.delByPattern('feed:*');

    return {
      following: true,
      follow,
    };
  }
}

module.exports = new FollowToggleService();
