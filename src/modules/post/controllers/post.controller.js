const {
  createPostSchema,
  updatePostSchema,
} = require('../schemas/post.schema');

const storageProvider = require('../../../shared/providers/storage.provider');

const CreatePostService = require('../services/create.post.service');
const UpdatePostService = require('../services/update.post.service');
const DeletePostService = require('../services/delete.post.service');
const GetPostService = require('../services/get.post.service');
const ListPostsService = require('../services/list.post.service');
const FeedPostService = require('../services/feed.post.service');

const asyncHandler = require('../../../shared/utils/asyncHandler');

class PostController {
  list = asyncHandler(async (req, res) => {
    const userId = req.query.user_id || null;

    const post = await ListPostsService.execute(userId);

    return res.status(200).json(post);
  });

  get = asyncHandler(async (req, res) => {
    const postId = req.params.id;

    const post = await GetPostService.execute(postId);

    return res.status(200).json(post);
  });

  create = asyncHandler(async (req, res) => {
    const body = createPostSchema.parse(req.body);

    const file = req.file;

    if (!file) {
      throw new AppError('Image file is required', 400);
    }

    const filename = await storageProvider.process(file, 'posts');

    const post = await CreatePostService.execute({
      ...body,
      image: filename,
      user_id: req.user.id,
    });

    return res.status(201).json(post);
  });

  update = asyncHandler(async (req, res) => {
    const postId = req.params.id;
    const userId = req.user.id;

    const body = updatePostSchema.parse(req.body);

    let filename;

    if (req.file) {
      filename = await storageProvider.process(req.file, 'posts');
    }

    const updatePayload = {
      ...body,
      ...(filename && { image: filename }),
    };

    const updatePost = await UpdatePostService.execute(
      postId,
      updatePayload,
      userId,
    );

    return res.status(200).json(updatePost);
  });

  delete = asyncHandler(async (req, res) => {
    const postId = req.params.id;
    const userId = req.user.id;

    await DeletePostService.execute(postId, userId);

    return res.status(204).send();
  });

  feed = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const { cursor, limit } = req.query;

    let parsedCursor = null;

    if (cursor) {
      parsedCursor = JSON.parse(cursor);
    }

    const posts = await FeedPostService.execute(userId, {
      cursor: parsedCursor,
      limit: Number(limit) || 10,
    });

    return res.status(200).json(posts);
  });
}

module.exports = new PostController();
