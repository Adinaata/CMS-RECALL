import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { postService } from './post.service.js';

export const listPosts = asyncHandler(async (_req, res) => {
  const posts = await postService.listPosts();
  return ApiResponse.success(res, {
    message: 'Posts fetched',
    data: posts,
    meta: { total: posts.length },
  });
});

export const getPost = asyncHandler(async (req, res) => {
  const post = await postService.getPostById(req.params.id);
  return ApiResponse.success(res, { message: 'Post fetched', data: post });
});

export const createPost = asyncHandler(async (req, res) => {
  const post = await postService.createPost(req.body);
  return ApiResponse.created(res, post, 'Post created');
});

export const updatePost = asyncHandler(async (req, res) => {
  const post = await postService.updatePost(req.params.id, req.body);
  return ApiResponse.success(res, { message: 'Post updated', data: post });
});

export const deletePost = asyncHandler(async (req, res) => {
  await postService.deletePost(req.params.id);
  return ApiResponse.success(res, { message: 'Post deleted', data: null });
});
