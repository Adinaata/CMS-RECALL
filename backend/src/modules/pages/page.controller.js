import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { pageService } from './page.service.js';

export const listPages = asyncHandler(async (_req, res) => {
  const pages = await pageService.listPages();
  return ApiResponse.success(res, { message: 'Pages fetched', data: pages });
});

export const createPage = asyncHandler(async (req, res) => {
  const page = await pageService.createPage(req.body);
  return ApiResponse.created(res, page, 'Page created');
});
