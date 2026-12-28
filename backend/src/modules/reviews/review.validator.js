const VALID_RATINGS = ['again', 'hard', 'good', 'easy'];

export function validateSubmitReview(body = {}) {
  const errors = [];
  if (!body.rating || !VALID_RATINGS.includes(body.rating)) {
    errors.push(`rating is required and must be one of: ${VALID_RATINGS.join(', ')}`);
  }
  return errors;
}
