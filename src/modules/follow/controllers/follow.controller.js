const asyncHandler = require('../../../shared/utils/asyncHandler');
const FollowToggleService = require('../services/follow.toggle.service');

class FollowController {
  toggle = asyncHandler(async (req, res) => {
    const followerId = req.user.id;
    const followingId = req.params.userId;

    const result = await FollowToggleService.execute(followerId, followingId);

    return res.status(200).json(result);
  });
}

module.exports = new FollowController();
