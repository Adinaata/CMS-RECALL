import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { dashboardService } from './dashboard.service.js';

export const getDashboardSummary = asyncHandler(async (_req, res) => {
  const summary = await dashboardService.getSummary();
  return ApiResponse.success(res, {
    message: 'Dashboard summary fetched',
    data: summary,
  });
});
