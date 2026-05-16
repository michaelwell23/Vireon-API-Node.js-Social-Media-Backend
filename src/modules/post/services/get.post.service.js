const PostRepository = require('../repositories/post.repository');
const LikeToggleRepository = require('../../likes/repositories/like.toggle.repository');

const AppError = require('../../../shared/errors/AppError');
class GetPostService {
  async execute(id) {
    const post = await PostRepository.findById(id);

    if (!post) {
      throw new AppError('Post not found', 404);
    }

    return {
      ...post,
    };
  }
}

module.exports = new GetPostService();
