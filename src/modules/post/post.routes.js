const { Router } = require('express');
const multer = require('multer');

const PostController = require('./controllers/post.controller');
const uploadConfig = require('../../config/upload');

const authMiddleware = require('../../shared/middlewares/auth.middleware');

const upload = multer(uploadConfig);
const postRoutes = Router();

postRoutes.use(authMiddleware);

postRoutes.get('/feed', PostController.feed);

postRoutes.get('/', PostController.list);
postRoutes.get('/:id', PostController.get);
postRoutes.post('/', upload.single('image'), PostController.create);
postRoutes.put('/:id', upload.single('image'), PostController.update);
postRoutes.delete('/:id', PostController.delete);

module.exports = postRoutes;
