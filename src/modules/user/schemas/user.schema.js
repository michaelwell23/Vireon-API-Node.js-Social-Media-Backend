const { z } = require('zod');

const createUserSchema = z.object({
  username: z.string().min(3).max(30),
  fullname: z.string().min(3).max(120),
  email: z.string().email(),
  password: z.string().min(6),
  avatar: z.string().optional(),
  bio: z.string().max(255).optional(),
});

const updateUserSchema = z.object({
  username: z.string().min(3).max(30).optional(),
  fullname: z.string().min(3).max(120).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  avatar: z.string().optional(),
  bio: z.string().max(255).optional(),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
};
