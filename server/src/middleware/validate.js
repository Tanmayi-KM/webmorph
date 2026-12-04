import { ApiError } from '../utils/ApiError.js';

export function requireNonEmptyString(value, fieldName, maxLength = 400) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new ApiError(400, `"${fieldName}" must be a non-empty string.`);
  }
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    throw new ApiError(400, `"${fieldName}" exceeds maximum length of ${maxLength} characters.`);
  }
  return trimmed;
}

export function optionalString(value, fieldName, maxLength = 800) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') {
    throw new ApiError(400, `"${fieldName}" must be a string.`);
  }
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    throw new ApiError(400, `"${fieldName}" exceeds maximum length of ${maxLength} characters.`);
  }
  return trimmed;
}
