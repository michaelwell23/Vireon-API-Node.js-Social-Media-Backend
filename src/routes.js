const express = require('express');
const multer = require('multer');

const postRoutes = require('./modules/post/post.routes');
const userRoutes = require('./modules/user/user.routes');
const authRoutes = require('./modules/auth/auth.routes');
const likeRoutes = require('./modules/likes/like.routes');
const followRoutes = require('./modules/follow/follow.routes');

const routes = new express.Router();

routes.use('/auth', authRoutes);

routes.use('/posts', postRoutes);
routes.use('/posts', likeRoutes);
routes.use('/users', userRoutes);
routes.use('/follow', followRoutes);

module.exports = routes;
