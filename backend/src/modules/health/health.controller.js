import { ApiResponse } from '../../utils/ApiResponse.js';

export function getHealth(_req, res) {
  return ApiResponse.success(res, {
    message: 'API is healthy',
    data: {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
}
