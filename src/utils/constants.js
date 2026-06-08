/**
 * Application-wide constants for LexiTech Solutions Dictionary App
 */

export const APP_NAME = 'Dictionary Mobile Application';
export const COMPANY_NAME = 'LexiTech Solutions Ltd';

export const API_BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export const STORAGE_KEYS = {
  SEARCH_HISTORY: '@dictionary_search_history',
};

export const ERROR_MESSAGES = {
  EMPTY_SEARCH: 'Please enter a word.',
  WORD_NOT_FOUND: 'Word not found. Please try another word.',
  NO_INTERNET: 'Check your internet connection and try again.',
  API_FAILURE: 'Something went wrong. Please try again later.',
  NO_DATA: 'No data available.',
  AUDIO_FAILURE: 'Unable to play pronunciation. Please try again.',
  INVALID_AUDIO: 'Audio pronunciation is not available for this word.',
};

export const COLORS = {
  primary: '#1A73E8',
  primaryDark: '#1557B0',
  secondary: '#34A853',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  border: '#E5E7EB',
  error: '#DC2626',
  errorBackground: '#FEF2F2',
  success: '#059669',
  drawerBackground: '#1E3A5F',
  drawerActive: '#FFFFFF',
  drawerInactive: '#B0C4DE',
  cardShadow: '#000000',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

export const TOUCH_TARGET_MIN = 44;

export const MAX_HISTORY_ITEMS = 50;
