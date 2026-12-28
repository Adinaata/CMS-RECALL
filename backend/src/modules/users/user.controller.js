import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { userService } from './user.service.js';

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await userService.listUsers();
  return ApiResponse.success(res, { message: 'Users fetched', data: users });
});
