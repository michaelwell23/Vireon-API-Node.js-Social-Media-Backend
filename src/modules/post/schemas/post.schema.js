const { z } = require('zod');

const createPostSchema = z.object({
  place: z.string().optional(),
  description: z.string(),
  hashtags: z.string(),
  image: z.string().optional(),
});

const updatePostSchema = z.object({
  place: z.string().optional(),
  description: z.string().optional(),
  hashtags: z.string().optional(),
  image: z.string().optional(),
});

module.exports = {
  createPostSchema,
  updatePostSchema,
};
