const PostRepository = require('../repositories/post.repository');
const storageProvider = require('../../../shared/providers/storage.provider');
const cacheProvider = require('../../../shared/providers/cache.provider');

const AppError = require('../../../shared/errors/AppError');

class UpdatePostService {
  async execute(postId, data, userId) {
    const existingPost = await PostRepository.findById(postId);

    if (!existingPost) {
      throw new AppError('Post not found', 404);
    }

    if (existingPost.user_id !== userId) {
      throw new AppError('Unauthorized', 403);
    }

    if (data.image && existingPost.image) {
      await storageProvider.delete(existingPost.image, 'posts');
    }

    const updatedPost = await PostRepository.update(postId, data);

    if (!updatedPost) {
      throw new AppError('Update failed', 500);
    }

    await cacheProvider.delByPattern('feed:*');

    return updatedPost;
  }
}

module.exports = new UpdatePostService();
