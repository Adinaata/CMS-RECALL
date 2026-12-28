export function validateCreateFlashcard(body = {}) {
  const errors = [];
  if (!body.question || typeof body.question !== 'string' || body.question.trim().length < 3) {
    errors.push('Question is required and must be at least 3 characters');
  }
  if (!body.answer || typeof body.answer !== 'string' || body.answer.trim().length < 1) {
    errors.push('Answer is required');
  }
  return errors;
}
