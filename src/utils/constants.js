/**
 * Application-wide constants — Dark Blue & Gold palette
 */

export const APP_NAME = 'LexiDictionary';
export const COMPANY_NAME = 'LexiTech Solutions Ltd';
export const BRAND_TAGLINE = 'Discover the World of Words';

export const API_BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export const STORAGE_KEYS = {
  SEARCH_HISTORY: '@dictionary_search_history',
  THEME_MODE: '@dictionary_theme_mode',
};

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const ERROR_TYPES = {
  VALIDATION: 'VALIDATION',
  WORD_NOT_FOUND: 'WORD_NOT_FOUND',
  NO_INTERNET: 'NO_INTERNET',
  API_FAILURE: 'API_FAILURE',
  NO_DATA: 'NO_DATA',
};

export const AUDIO_PLAYBACK_STATE = {
  STOPPED: 'stopped',
  PLAYING: 'playing',
  PAUSED: 'paused',
};

export const AUDIO_STATE_LABELS = {
  stopped: 'Stopped',
  playing: 'Playing',
  paused: 'Paused',
};

export const ERROR_MESSAGES = {
  EMPTY_SEARCH: 'Please enter a word to search.',
  MULTIPLE_WORDS: 'Please search for one word, not a sentence.',
  CONTAINS_NUMBERS: 'Please search for a word instead of numbers.',
  CONTAINS_SYMBOLS: 'Please search for a word instead of numbers.',
  WORD_NOT_FOUND: 'Word not found. Please try another word.',
  NO_INTERNET: 'Check your internet connection and try again.',
  API_FAILURE: 'Something went wrong. Please try again later.',
  NO_DATA: 'No data available.',
  AUDIO_FAILURE: 'Unable to play pronunciation. Please try again.',
  NO_AUDIO_AVAILABLE:
    'No audio pronunciation is available for this word.',
  INVALID_AUDIO:
    'No audio pronunciation is available for this word.',
  SEARCH_TOO_LONG: 'Search term is too long. Please enter a shorter word.',
};

export const LIGHT_COLORS = {
  primary: '#0A2463',
  primaryDark: '#061A47',
  primaryMid: '#1E3A8A',
  primaryLight: '#2B4C8C',
  primarySoft: '#E8EEF9',
  accent: '#D4AF37',
  accentDark: '#B8860B',
  accentSoft: '#FEF3C7',
  accentRose: '#D4AF37',
  gold: '#D4AF37',
  goldLight: '#F5E6B8',
  secondary: '#10B981',
  background: '#F8FAFC',
  backgroundWarm: '#FFFBF0',
  surface: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#64748B',
  textLight: '#94A3B8',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  error: '#EF4444',
  errorSoft: '#FEE2E2',
  errorBackground: '#FEF2F2',
  success: '#10B981',
  warning: '#F59E0B',
  chipBackground: '#F1F5F9',
  chipActive: '#FEF3C7',
  drawerBackground: '#061A47',
  drawerActive: '#FFFFFF',
  drawerInactive: '#93B4E8',
  cardShadow: '#0A2463',
  gradientStart: '#0A2463',
  gradientEnd: '#D4AF37',
  gradientAccent: '#B8860B',
  playing: '#10B981',
  paused: '#F59E0B',
  stopped: '#94A3B8',
  headerIcon: '#061A47',
};

export const DARK_COLORS = {
  primary: '#60A5FA',
  primaryDark: '#BFDBFE',
  primaryMid: '#3B82F6',
  primaryLight: '#93C5FD',
  primarySoft: '#1E293B',
  accent: '#D4AF37',
  accentDark: '#B8860B',
  accentSoft: '#422006',
  accentRose: '#D4AF37',
  gold: '#D4AF37',
  goldLight: '#F5E6B8',
  secondary: '#34D399',
  background: '#0B1220',
  backgroundWarm: '#111827',
  surface: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textLight: '#64748B',
  border: '#334155',
  borderLight: '#1E293B',
  error: '#F87171',
  errorSoft: '#450A0A',
  errorBackground: '#2D1515',
  success: '#34D399',
  warning: '#FBBF24',
  chipBackground: '#334155',
  chipActive: '#422006',
  drawerBackground: '#020617',
  drawerActive: '#FFFFFF',
  drawerInactive: '#93C5FD',
  cardShadow: '#000000',
  gradientStart: '#1E3A8A',
  gradientEnd: '#D4AF37',
  gradientAccent: '#B8860B',
  playing: '#34D399',
  paused: '#FBBF24',
  stopped: '#64748B',
  headerIcon: '#BFDBFE',
};

/** @deprecated Use useTheme().colors instead */
export const COLORS = LIGHT_COLORS;

export const buildGradients = (colors) => ({
  primary: [colors.gradientStart, colors.gradientEnd],
  warm: [colors.primaryMid, colors.gold],
  soft: [colors.primarySoft, colors.backgroundWarm],
  drawer: [colors.drawerBackground, colors.primaryMid],
  health: [colors.primaryMid, colors.gold],
  goldShine: [colors.gold, colors.accentDark],
});

export const GRADIENTS = buildGradients(LIGHT_COLORS);

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  hero: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
};

export const buildShadow = (colors) => ({
  card: {
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  search: {
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  button: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  glow: {
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 4,
  },
});

export const SHADOW = buildShadow(LIGHT_COLORS);

export const ANIMATION = {
  fast: 200,
  normal: 350,
  slow: 500,
  spring: { damping: 14, stiffness: 140 },
};

export const TOUCH_TARGET_MIN = 44;

export const MAX_HISTORY_ITEMS = 50;
