import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { resourceService } from './resource.service.js';

export const addResource = asyncHandler(async (req, res) => {
  const resource = await resourceService.addResource(req.params.id, req.body);
  return ApiResponse.created(res, resource, 'Resource added');
});

export const deleteResource = asyncHandler(async (req, res) => {
  await resourceService.deleteResource(req.params.id);
  return ApiResponse.success(res, { message: 'Resource deleted', data: null });
});
