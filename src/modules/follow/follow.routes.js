const express = require('express');
const authMiddleware = require('../../shared/middlewares/auth.middleware');
const FollowController = require('./controllers/follow.controller');

const router = express.Router();

router.post('/users/:userId', authMiddleware, FollowController.toggle);

module.exports = router;
