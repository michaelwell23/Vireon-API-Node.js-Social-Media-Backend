const express = require('express');

const AuthLoginController = require('./controllers/auth.login.controller');
const AuthRefreshController = require('./controllers/auth.refresh.controller');
const AuthLogoutController = require('./controllers/auth.logout.controller');

const {
  forgotPasswordController,
} = require('./controllers/auth.forgot-password.controller');

const {
  resetPasswordController,
} = require('./controllers/auth.reset-password.controller');

const loginRateLimit = require('../../shared/middlewares/auth.rate-limit');
const {
  forgotPasswordRateLimit,
} = require('../../shared/middlewares/forgot-password.rate-limit');

const authRoutes = new express.Router();

authRoutes.post('/login', loginRateLimit, AuthLoginController.login);
authRoutes.post('/refresh', AuthRefreshController.refresh);
authRoutes.post('/logout', AuthLogoutController.logout);

authRoutes.post(
  '/forgot-password',
  forgotPasswordRateLimit,
  forgotPasswordController,
);
authRoutes.post('/reset-password', resetPasswordController);

module.exports = authRoutes;
