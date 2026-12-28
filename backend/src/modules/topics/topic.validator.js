export function validateCreateTopic(body = {}) {
  const errors = [];
  if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.push('Topic name is required and must be at least 2 characters');
  }
  return errors;
}

export function validateUpdateTopic(body = {}) {
  const errors = [];
  if (body.name !== undefined && (typeof body.name !== 'string' || body.name.trim().length < 2)) {
    errors.push('Topic name must be at least 2 characters');
  }
  return errors;
}
