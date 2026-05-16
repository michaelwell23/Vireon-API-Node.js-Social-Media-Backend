const asyncHandler = require('../../../shared/utils/asyncHandler');
const { refreshSchema } = require('../schemas/auth.refresh.schema');
const AuthRefreshService = require('../services/auth.refresh.service');

class AuthRefreshController {
  refresh = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;

    const tokens = await AuthRefreshService.execute(refreshToken);

    return res.status(200).json(tokens);
  });
}

module.exports = new AuthRefreshController();
