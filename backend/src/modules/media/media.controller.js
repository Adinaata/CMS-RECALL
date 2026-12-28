import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { mediaService } from './media.service.js';

export const listMedia = asyncHandler(async (_req, res) => {
  const items = await mediaService.listMedia();
  return ApiResponse.success(res, { message: 'Media fetched', data: items });
});
