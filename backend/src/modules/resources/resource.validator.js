const VALID_TYPES = ['docs', 'article', 'video', 'repo'];

export function validateCreateResource(body = {}) {
  const errors = [];
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 2) {
    errors.push('Resource title is required');
  }
  if (!body.url || typeof body.url !== 'string') {
    errors.push('Resource url is required');
  } else {
    try {
      new URL(body.url);
    } catch {
      errors.push('Resource url must be a valid URL');
    }
  }
  if (body.resourceType && !VALID_TYPES.includes(body.resourceType)) {
    errors.push(`resourceType must be one of: ${VALID_TYPES.join(', ')}`);
  }
  return errors;
}
