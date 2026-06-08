import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { searchWord as fetchWord } from '../services/dictionaryApi';
import {
  loadSearchHistory,
  saveToSearchHistory,
  clearSearchHistory as clearStoredHistory,
} from '../storage/historyStorage';
import { validateSearchInput } from '../utils/validators';
import { ERROR_TYPES } from '../utils/constants';

const HistoryContext = createContext(null);

/**
 * Provider component managing search history, current word, loading, and error states.
 */
export const HistoryProvider = ({ children }) => {
  const [searchHistory, setSearchHistory] = useState([]);
  const [currentWord, setCurrentWord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [errorType, setErrorType] = useState(null);
  const [lastSearchTerm, setLastSearchTerm] = useState('');

  useEffect(() => {
    const initializeHistory = async () => {
      const history = await loadSearchHistory();
      setSearchHistory(history);
    };
    initializeHistory();
  }, []);

  /**
   * Performs a dictionary search with validation and state management.
   * @param {string} word - Word to search
   * @param {boolean} saveHistory - Whether to persist to search history
   * @returns {Promise<Object|null>} Word data on success, null on failure
   */
  const searchWord = useCallback(async (word, saveHistory = true) => {
    const validation = validateSearchInput(word);

    if (!validation.isValid) {
      setError(validation.error);
      setErrorType(ERROR_TYPES.VALIDATION);
      setCurrentWord(null);
      setLoading(false);
      return null;
    }

    setLoading(true);
    setError(null);
    setErrorType(null);
    setLastSearchTerm(validation.sanitized);

    try {
      const wordData = await fetchWord(validation.sanitized);
      setCurrentWord(wordData);

      if (saveHistory) {
        const updatedHistory = await saveToSearchHistory({
          word: wordData.word,
          phonetic: wordData.phonetic,
          partOfSpeech: wordData.meanings?.[0]?.partOfSpeech || '',
        });
        setSearchHistory(updatedHistory);
      }

      return wordData;
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again later.');
      setErrorType(err.type || ERROR_TYPES.API_FAILURE);
      setCurrentWord(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Retries the last failed search.
   */
  const retrySearch = useCallback(async () => {
    if (lastSearchTerm) {
      return searchWord(lastSearchTerm);
    }
    return null;
  }, [lastSearchTerm, searchWord]);

  /**
   * Clears all search history after confirmation.
   */
  const clearHistory = useCallback(async () => {
    const success = await clearStoredHistory();
    if (success) {
      setSearchHistory([]);
    }
    return success;
  }, []);

  /**
   * Clears the current error state.
   */
  const clearError = useCallback(() => {
    setError(null);
    setErrorType(null);
  }, []);

  const value = {
    searchHistory,
    currentWord,
    loading,
    error,
    errorType,
    lastSearchTerm,
    searchWord,
    retrySearch,
    clearHistory,
    clearError,
    setCurrentWord,
  };

  return (
    <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>
  );
};

/**
 * Custom hook to access dictionary context.
 * @returns {Object} Dictionary context value
 */
export const useDictionary = () => {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useDictionary must be used within a HistoryProvider');
  }
  return context;
};

export default HistoryContext;
