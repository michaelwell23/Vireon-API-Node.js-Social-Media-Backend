const { loginSchema } = require('../schemas/auth.login.schema');
const AuthLoginService = require('../services/auth.login.service');
const asyncHandler = require('../../../shared/utils/asyncHandler');

class AuthLoginController {
  login = asyncHandler(async (req, res) => {
    const body = loginSchema.parse(req.body);

    const user = await AuthLoginService.execute(body);

    return res.status(200).json(user);
  });
}

module.exports = new AuthLoginController();
