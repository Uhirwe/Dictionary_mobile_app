import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Searchbar, Button } from 'react-native-paper';
import { useDictionary } from '../context/HistoryContext';
import WordCard from '../components/WordCard';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  TOUCH_TARGET_MIN,
} from '../utils/constants';

/**
 * Screen displaying searchable search history with clear functionality.
 */
const HistoryScreen = ({ navigation }) => {
  const [filterText, setFilterText] = useState('');
  const {
    searchHistory,
    loading,
    error,
    searchWord,
    clearHistory,
    retrySearch,
    clearError,
  } = useDictionary();

  const filteredHistory = useMemo(() => {
    if (!filterText.trim()) {
      return searchHistory;
    }
    const query = filterText.trim().toLowerCase();
    return searchHistory.filter((word) =>
      word.toLowerCase().includes(query)
    );
  }, [searchHistory, filterText]);

  const handleWordPress = async (word) => {
    clearError();
    const result = await searchWord(word);
    if (result) {
      navigation.navigate('WordDetails');
    }
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all search history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearHistory();
          },
        },
      ]
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📚</Text>
      <Text style={styles.emptyTitle}>No Search History</Text>
      <Text style={styles.emptySubtitle}>
        Words you search for will appear here for quick access.
      </Text>
    </View>
  );

  const renderNoResults = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No matching words</Text>
      <Text style={styles.emptySubtitle}>
        Try a different search term in the filter above.
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Filter history..."
          value={filterText}
          onChangeText={setFilterText}
          style={styles.searchbar}
          inputStyle={styles.searchbarInput}
          iconColor={COLORS.primary}
          accessibilityLabel="Filter search history"
        />

        {searchHistory.length > 0 ? (
          <Button
            mode="outlined"
            onPress={handleClearHistory}
            textColor={COLORS.error}
            style={styles.clearButton}
            icon="delete-outline"
            accessibilityLabel="Clear all search history"
            accessibilityRole="button"
          >
            Clear History
          </Button>
        ) : null}
      </View>

      {loading ? <LoadingIndicator message="Fetching word..." /> : null}

      {error ? (
        <View style={styles.errorContainer}>
          <ErrorMessage message={error} onRetry={retrySearch} />
        </View>
      ) : null}

      <FlatList
        data={filteredHistory}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item }) => (
          <WordCard
            word={item}
            onPress={() => handleWordPress(item)}
            subtitle="Tap to view definition"
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          filteredHistory.length === 0 && styles.listContentEmpty,
        ]}
        ListEmptyComponent={
          searchHistory.length === 0 ? renderEmptyState : renderNoResults
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SPACING.md,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchbar: {
    borderRadius: 8,
    backgroundColor: COLORS.background,
    elevation: 0,
    marginBottom: SPACING.sm,
    minHeight: TOUCH_TARGET_MIN,
  },
  searchbarInput: {
    fontSize: FONT_SIZES.md,
  },
  clearButton: {
    borderColor: COLORS.error,
    borderRadius: 8,
    minHeight: TOUCH_TARGET_MIN,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  listContentEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  errorContainer: {
    paddingHorizontal: SPACING.md,
  },
});

export default HistoryScreen;
