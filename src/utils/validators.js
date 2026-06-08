import { ERROR_MESSAGES } from './constants';

/**
 * Sanitizes search input by trimming and collapsing internal whitespace.
 * @param {string} input - Raw search input
 * @returns {string} Sanitized word
 */
export const sanitizeSearchInput = (input) => {
  if (!input || typeof input !== 'string') {
    return '';
  }
  return input.trim().replace(/\s+/g, ' ');
};

/**
 * Validates search input before API call.
 * @param {string} input - Raw search input
 * @returns {{ isValid: boolean, sanitized: string, error: string | null }}
 */
export const validateSearchInput = (input) => {
  const sanitized = sanitizeSearchInput(input);

  if (!sanitized) {
    return {
      isValid: false,
      sanitized: '',
      error: ERROR_MESSAGES.EMPTY_SEARCH,
    };
  }

  if (sanitized.length > 100) {
    return {
      isValid: false,
      sanitized,
      error: 'Search term is too long. Please enter a shorter word.',
    };
  }

  if (!/^[a-zA-Z\s'-]+$/.test(sanitized)) {
    return {
      isValid: false,
      sanitized,
      error: 'Please enter a valid English word.',
    };
  }

  return {
    isValid: true,
    sanitized,
    error: null,
  };
};
