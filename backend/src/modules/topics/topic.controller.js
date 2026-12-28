import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { topicService } from './topic.service.js';

export const listTopics = asyncHandler(async (_req, res) => {
  const topics = await topicService.listTopics();
  return ApiResponse.success(res, {
    message: 'Topics fetched',
    data: topics,
    meta: { total: topics.length },
  });
});

export const createTopic = asyncHandler(async (req, res) => {
  const topic = await topicService.createTopic(req.user.id, req.body);
  return ApiResponse.created(res, topic, 'Topic created');
});

export const updateTopic = asyncHandler(async (req, res) => {
  const topic = await topicService.updateTopic(req.params.id, req.body);
  return ApiResponse.success(res, { message: 'Topic updated', data: topic });
});

export const deleteTopic = asyncHandler(async (req, res) => {
  await topicService.deleteTopic(req.params.id);
  return ApiResponse.success(res, { message: 'Topic deleted', data: null });
});
