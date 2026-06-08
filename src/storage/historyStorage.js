import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, MAX_HISTORY_ITEMS } from '../utils/constants';
import { getHistoryWord, normalizeHistoryItem } from '../utils/historyHelpers';

/**
 * Loads search history from AsyncStorage.
 * @returns {Promise<Array>} Array of history items (most recent first)
 */
export const loadSearchHistory = async () => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    if (!stored) {
      return [];
    }
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.map(normalizeHistoryItem);
  } catch (error) {
    console.error('Failed to load search history:', error);
    return [];
  }
};

/**
 * Saves a word entry to search history with metadata and search count.
 * @param {Object|string} entry - Word data or word string
 * @returns {Promise<Array>} Updated history array
 */
export const saveToSearchHistory = async (entry) => {
  try {
    const incoming =
      typeof entry === 'string'
        ? normalizeHistoryItem(entry)
        : normalizeHistoryItem({
            word: entry?.word,
            phonetic: entry?.phonetic,
            partOfSpeech: entry?.partOfSpeech,
            searchedAt: new Date().toISOString(),
          });

    const normalizedWord = incoming.word.trim().toLowerCase();
    if (!normalizedWord) {
      return [];
    }

    const currentHistory = await loadSearchHistory();
    const existing = currentHistory.find(
      (item) => getHistoryWord(item).toLowerCase() === normalizedWord
    );

    const newEntry = {
      word: incoming.word.trim(),
      phonetic: incoming.phonetic || existing?.phonetic || '',
      partOfSpeech: incoming.partOfSpeech || existing?.partOfSpeech || '',
      searchedAt: new Date().toISOString(),
      searchCount: existing ? (existing.searchCount || 1) + 1 : 1,
    };

    const filtered = currentHistory.filter(
      (item) => getHistoryWord(item).toLowerCase() !== normalizedWord
    );

    const updatedHistory = [newEntry, ...filtered].slice(0, MAX_HISTORY_ITEMS);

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
