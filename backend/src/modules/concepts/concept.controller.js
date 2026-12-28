import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { conceptService } from './concept.service.js';

export const listConcepts = asyncHandler(async (req, res) => {
  const { items, meta } = await conceptService.listConcepts(req.query);
  return ApiResponse.success(res, {
    message: 'Concepts fetched',
    data: items,
    meta,
  });
});

export const getConcept = asyncHandler(async (req, res) => {
  const concept = await conceptService.getConcept(req.params.idOrSlug);
  return ApiResponse.success(res, { message: 'Concept fetched', data: concept });
});

export const createConcept = asyncHandler(async (req, res) => {
  const concept = await conceptService.createConcept(req.user.id, req.body);
  return ApiResponse.created(res, concept, 'Concept created');
});

export const updateConcept = asyncHandler(async (req, res) => {
  const concept = await conceptService.updateConcept(req.params.id, req.body);
  return ApiResponse.success(res, { message: 'Concept updated', data: concept });
});

export const deleteConcept = asyncHandler(async (req, res) => {
  await conceptService.deleteConcept(req.params.id);
  return ApiResponse.success(res, { message: 'Concept deleted', data: null });
});
