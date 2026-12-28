import { ApiError } from '../utils/ApiError.js';

/**
 * Lightweight request validator factory.
 * Accepts a function returning an array of error strings (empty if valid).
 */
export function validate(validatorFn) {
  return (req, _res, next) => {
    const errors = validatorFn(req.body);
    if (errors.length > 0) {
      return next(new ApiError(400, 'Validation failed', errors));
    }
    next();
  };
}
