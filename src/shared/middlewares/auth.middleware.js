const AppError = require('../errors/AppError');
const tokenProvider = require('../../modules/auth/providers/auth.token.provider');

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token missing', 401);
  }

  const [, token] = authHeader.split(' ');

  try {
    const decoded = tokenProvider.verifyAccessToken(token);

    req.user = {
      id: decoded.id,
    };

    return next();
  } catch (err) {
    throw new AppError('Invalid token', 401);
  }
};
