/**
 * Normalizes history items for backward compatibility (string or object).
 */
export const normalizeHistoryItem = (item) => {
  if (typeof item === 'string') {
    return {
      word: item,
      phonetic: '',
      partOfSpeech: '',
      searchedAt: null,
      searchCount: 1,
    };
  }

  return {
    word: item?.word || '',
    phonetic: item?.phonetic || '',
    partOfSpeech: item?.partOfSpeech || '',
    searchedAt: item?.searchedAt || null,
    searchCount: item?.searchCount || 1,
  };
};

/**
 * Extracts the word string from a history item.
 */
export const getHistoryWord = (item) => normalizeHistoryItem(item).word;

/**
 * Formats a history date label like "YESTERDAY", "MONDAY", or "OCT 24".
 */
export const formatHistoryDateLabel = (dateString) => {
  if (!dateString) {
    return 'RECENT';
  }

  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0);
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'TODAY';
  if (diffDays === 1) return 'YESTERDAY';
  if (diffDays < 7) {
    return date
      .toLocaleDateString('en-US', { weekday: 'long' })
      .toUpperCase();
  }

  return date
    .toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    .toUpperCase();
};
