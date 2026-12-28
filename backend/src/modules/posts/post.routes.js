import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { validateCreatePost, validateUpdatePost } from './post.validator.js';
import {
  listPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} from './post.controller.js';

export const postRouter = Router();

postRouter.get('/', listPosts);
postRouter.get('/:id', getPost);
postRouter.post('/', validate(validateCreatePost), createPost);
postRouter.put('/:id', validate(validateUpdatePost), updatePost);
postRouter.delete('/:id', deletePost);
