const { Router } = require('express');
const multer = require('multer');

const UserController = require('./controller/user.controller');
const uploadConfig = require('../../config/upload');

const upload = multer(uploadConfig);
const userRoutes = Router();

userRoutes.get('/', UserController.list);
userRoutes.get('/:id', UserController.get);
userRoutes.post('/', upload.single('avatar'), UserController.create);
userRoutes.put('/:id', upload.single('avatar'), UserController.update);
userRoutes.delete('/:id', UserController.delete);

module.exports = userRoutes;
