import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, MAX_HISTORY_ITEMS } from '../utils/constants';

/**
 * Loads search history from AsyncStorage.
 * @returns {Promise<string[]>} Array of previously searched words (most recent first)
 */
export const loadSearchHistory = async () => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    if (!stored) {
      return [];
    }
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load search history:', error);
    return [];
  }
};

/**
 * Saves a word to search history, preventing duplicates and keeping most recent first.
 * @param {string} word - Word to add to history
 * @returns {Promise<string[]>} Updated history array
 */
export const saveToSearchHistory = async (word) => {
  try {
    const normalizedWord = word.trim().toLowerCase();
    if (!normalizedWord) {
      return [];
    }

    const currentHistory = await loadSearchHistory();
    const filtered = currentHistory.filter(
      (item) => item.toLowerCase() !== normalizedWord
    );
    const updatedHistory = [word.trim(), ...filtered].slice(0, MAX_HISTORY_ITEMS);

    await AsyncStorage.setItem(
      STORAGE_KEYS.SEARCH_HISTORY,
      JSON.stringify(updatedHistory)
    );

    return updatedHistory;
  } catch (error) {
    console.error('Failed to save search history:', error);
    return [];
  }
};

/**
 * Clears all search history from AsyncStorage.
 * @returns {Promise<boolean>} Success status
 */
export const clearSearchHistory = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
    return true;
  } catch (error) {
    console.error('Failed to clear search history:', error);
    return false;
  }
};
