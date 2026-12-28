export function validateCreatePost(body = {}) {
  const errors = [];
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 3) {
    errors.push('Title is required and must be at least 3 characters');
  }
  if (body.status && !['draft', 'published'].includes(body.status)) {
    errors.push('Status must be either "draft" or "published"');
  }
  return errors;
}

export function validateUpdatePost(body = {}) {
  const errors = [];
  if (body.title !== undefined && (typeof body.title !== 'string' || body.title.trim().length < 3)) {
    errors.push('Title must be at least 3 characters');
  }
  if (body.status !== undefined && !['draft', 'published'].includes(body.status)) {
    errors.push('Status must be either "draft" or "published"');
  }
  return errors;
}
