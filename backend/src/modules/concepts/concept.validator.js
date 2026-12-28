const MASTERY_LEVELS = ['forgot', 'learning', 'familiar', 'mastered'];
const STATUS_VALUES = ['draft', 'published', 'archived'];

export function validateCreateConcept(body = {}) {
  const errors = [];
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 2) {
    errors.push('Title is required and must be at least 2 characters');
  }
  if (!body.topicId && !body.topicSlug) {
    errors.push('topicId (or topicSlug) is required');
  }
  if (!body.summary || typeof body.summary !== 'string' || body.summary.trim().length < 5) {
    errors.push('Summary is required and must be at least 5 characters');
  }
  if (body.masteryLevel && !MASTERY_LEVELS.includes(body.masteryLevel)) {
    errors.push(`masteryLevel must be one of: ${MASTERY_LEVELS.join(', ')}`);
  }
  if (body.status && !STATUS_VALUES.includes(body.status)) {
    errors.push(`status must be one of: ${STATUS_VALUES.join(', ')}`);
  }
  if (body.tags !== undefined && !Array.isArray(body.tags)) {
    errors.push('tags must be an array of strings');
  }
  return errors;
}

export function validateUpdateConcept(body = {}) {
  const errors = [];
  if (body.title !== undefined && (typeof body.title !== 'string' || body.title.trim().length < 2)) {
    errors.push('Title must be at least 2 characters');
  }
  if (body.summary !== undefined && (typeof body.summary !== 'string' || body.summary.trim().length < 5)) {
    errors.push('Summary must be at least 5 characters');
  }
  if (body.masteryLevel !== undefined && !MASTERY_LEVELS.includes(body.masteryLevel)) {
    errors.push(`masteryLevel must be one of: ${MASTERY_LEVELS.join(', ')}`);
  }
  if (body.status !== undefined && !STATUS_VALUES.includes(body.status)) {
    errors.push(`status must be one of: ${STATUS_VALUES.join(', ')}`);
  }
  if (body.tags !== undefined && !Array.isArray(body.tags)) {
    errors.push('tags must be an array of strings');
  }
  return errors;
}
