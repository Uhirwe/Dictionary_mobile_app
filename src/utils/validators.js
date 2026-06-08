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
 * Checks (in order): empty, length, multiple words, numbers, symbols.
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
      error: ERROR_MESSAGES.SEARCH_TOO_LONG,
    };
  }

  if (/\s/.test(sanitized)) {
    return {
      isValid: false,
      sanitized,
      error: ERROR_MESSAGES.MULTIPLE_WORDS,
    };
  }

  if (/\d/.test(sanitized)) {
    return {
      isValid: false,
      sanitized,
      error: ERROR_MESSAGES.CONTAINS_NUMBERS,
    };
  }

  if (!/^[a-zA-Z'-]+$/.test(sanitized)) {
    return {
      isValid: false,
      sanitized,
      error: ERROR_MESSAGES.CONTAINS_SYMBOLS,
    };
  }

  return {
    isValid: true,
    sanitized,
    error: null,
  };
};
