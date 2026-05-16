const asyncHandler = require('../../../shared/utils/asyncHandler');
const LikeToggleService = require('../services/like.toggle.service');

class LikeController {
  toggle = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const postId = req.params.postId;

    const result = await LikeToggleService.execute(userId, postId);

    return res.status(200).json(result);
  });
}

module.exports = new LikeController();
