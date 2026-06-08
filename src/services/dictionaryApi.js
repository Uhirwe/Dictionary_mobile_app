import axios from 'axios';
import { API_BASE_URL, ERROR_MESSAGES } from '../utils/constants';

/**
 * Custom error class for dictionary API errors with user-friendly messages.
 */
export class DictionaryApiError extends Error {
  constructor(message, type = 'API_FAILURE', statusCode = null) {
    super(message);
    this.name = 'DictionaryApiError';
    this.type = type;
    this.statusCode = statusCode;
  }
}

/**
 * Extracts audio URLs from phonetics array.
 * @param {Array} phonetics - API phonetics array
 * @returns {Array<{ text: string, audio: string }>}
 */
const extractPhonetics = (phonetics = []) => {
  return phonetics
    .filter((item) => item?.audio && item.audio.trim() !== '')
    .map((item) => ({
      text: item?.text || '',
      audio: item.audio.startsWith('//') ? `https:${item.audio}` : item.audio,
    }));
};

/**
 * Normalizes API response into a clean, consistent data structure.
 * @param {Array} data - Raw API response array
 * @returns {Object} Normalized word data
 */
const normalizeWordData = (data) => {
  if (!Array.isArray(data) || data.length === 0) {
    throw new DictionaryApiError(ERROR_MESSAGES.NO_DATA, 'NO_DATA');
  }

  const entry = data[0];

  const phoneticText =
    entry?.phonetic ||
    entry?.phonetics?.find((p) => p?.text)?.text ||
    '';

  const audioSources = extractPhonetics(entry?.phonetics);

  const meanings = (entry?.meanings || []).map((meaning) => ({
    partOfSpeech: meaning?.partOfSpeech || 'unknown',
    definitions: (meaning?.definitions || []).map((def) => ({
      definition: def?.definition || '',
      example: def?.example || null,
      synonyms: def?.synonyms || [],
      antonyms: def?.antonyms || [],
    })),
    synonyms: meaning?.synonyms || [],
    antonyms: meaning?.antonyms || [],
  }));

  return {
    word: entry?.word || '',
    phonetic: phoneticText,
    audioSources,
    meanings,
    sourceUrls: entry?.sourceUrls || [],
  };
};

/**
 * Determines error type and message from axios error.
 * @param {Error} error - Axios or network error
 * @returns {DictionaryApiError}
 */
const handleApiError = (error) => {
  if (!error.response) {
    const isNetworkError =
      error.message === 'Network Error' ||
      error.code === 'ECONNABORTED' ||
      error.code === 'ERR_NETWORK';

    if (isNetworkError) {
      return new DictionaryApiError(ERROR_MESSAGES.NO_INTERNET, 'NO_INTERNET');
    }
    return new DictionaryApiError(ERROR_MESSAGES.API_FAILURE, 'API_FAILURE');
  }

  const status = error.response.status;

  if (status === 404) {
    return new DictionaryApiError(
      ERROR_MESSAGES.WORD_NOT_FOUND,
      'WORD_NOT_FOUND',
      404
    );
  }

  return new DictionaryApiError(
    ERROR_MESSAGES.API_FAILURE,
    'API_FAILURE',
    status
  );
};

/**
 * Searches for a word definition using the Free Dictionary API.
 * @param {string} word - Word to search
 * @returns {Promise<Object>} Normalized word data
 */
export const searchWord = async (word) => {
  const encodedWord = encodeURIComponent(word.trim().toLowerCase());
  const url = `${API_BASE_URL}/${encodedWord}`;

  try {
    const response = await axios.get(url, {
      timeout: 15000,
      headers: {
        Accept: 'application/json',
      },
    });

    return normalizeWordData(response.data);
  } catch (error) {
    if (error instanceof DictionaryApiError) {
      throw error;
    }
    throw handleApiError(error);
  }
};
