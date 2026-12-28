import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { tagService } from './tag.service.js';

export const listTags = asyncHandler(async (_req, res) => {
  const tags = await tagService.listTags();
  return ApiResponse.success(res, {
    message: 'Tags fetched',
    data: tags,
    meta: { total: tags.length },
  });
});
