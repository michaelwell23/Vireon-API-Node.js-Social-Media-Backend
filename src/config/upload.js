const multer = require('multer');
const path = require('path');

const isTest = process.env.NODE_ENV === 'test';

const storage = isTest
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: path.resolve(__dirname, '..', '..', 'uploads'),
      filename: (req, file, cb) => {
        const unique = Date.now() + '-' + file.originalname;
        cb(null, unique);
      },
    });

module.exports = {
  storage,
};
