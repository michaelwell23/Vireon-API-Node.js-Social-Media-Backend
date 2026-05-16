const PostRepository = require('../repositories/post.repository');
const LikeToggleRepository = require('../../likes/repositories/like.toggle.repository');

class ListPostsService {
  async execute(userId) {
    let posts;

    if (userId) {
      posts = PostRepository.findByUser(userId);
    } else {
      posts = await PostRepository.findAll();
    }

    const postsWithLikes = await Promise.all(
      posts.map(async (post) => {
        return {
          ...post,
        };
      }),
    );

    return postsWithLikes;
  }
}

module.exports = new ListPostsService();
