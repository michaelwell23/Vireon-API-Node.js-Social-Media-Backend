const express = require('express');
const LikeController = require('./controllers/like.toggle.controller');
const authMiddleware = require('../../shared/middlewares/auth.middleware.js');

const likeRoutes = express.Router();

likeRoutes.post('/:postId/like', authMiddleware, LikeController.toggle);

module.exports = likeRoutes;
