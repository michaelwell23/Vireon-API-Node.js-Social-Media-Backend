const asyncHandler = require('../../../shared/utils/asyncHandler');
const { logoutSchema } = require('../schemas/auth.logout.schema');
const AuthLogoutService = require('../services/auth.logout.service');

class AuthLogoutController {
  logout = asyncHandler(async (req, res) => {
    const { refreshToken } = logoutSchema.parse(req.body);

    await AuthLogoutService.execute(refreshToken);

    return res.status(204).send();
  });
}

module.exports = new AuthLogoutController();
