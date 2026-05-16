const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

class StorageProvider {
  async process(file, folder = 'posts') {
    if (process.env.NODE_ENV === 'test') {
      return file.originalname;
    }

    const filename = file.filename;
    const outputDir = path.resolve(file.destination, folder, 'resized');

    await fs.promises.mkdir(outputDir, { recursive: true });
    const outputPath = path.resolve(outputDir, filename);

    await sharp(file.path).resize(500).jpeg({ quality: 80 }).toFile(outputPath);
    await fs.promises.unlink(file.path);

    return filename;
  }

  async delete(filename, folder) {
    if (!filename) return;

    const filePath = path.resolve(
      __dirname,
      '..',
      '..',
      '..',
      'uploads',
      folder,
      'resized',
      filename,
    );

    try {
      await fs.promises.unlink(filePath);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }
  }
}

module.exports = new StorageProvider();
