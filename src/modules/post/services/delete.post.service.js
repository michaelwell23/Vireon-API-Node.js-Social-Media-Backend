const PostRepository = require('../repositories/post.repository');
const storageProvider = require('../../../shared/providers/storage.provider');
const AppError = require('../../../shared/errors/AppError');
const cacheProvider = require('../../../shared/providers/cache.provider');

class DeletePostService {
  async execute(postId, userId) {
    const post = await PostRepository.findById(postId);

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    if (post.user_id !== userId) {
      throw new AppError('Unauthorized', 403);
    }

    if (post.image) {
      await storageProvider.delete(post.image, 'posts');
    }

    await cacheProvider.delByPattern('feed:*');

    await PostRepository.delete(postId);
  }
}

module.exports = new DeletePostService();
