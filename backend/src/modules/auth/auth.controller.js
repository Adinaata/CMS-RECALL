import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { getCurrentUser, loginUser } from './auth.service.js';

export const login = asyncHandler(async (req, res) => {
  const result = await loginUser(req.body);
  return ApiResponse.success(res, {
    message: 'Login successful',
    data: result,
  });
});

export const me = asyncHandler(async (req, res) => {
  const user = await getCurrentUser(req.user.id);
  return ApiResponse.success(res, {
    message: 'Current user',
    data: user,
  });
});
