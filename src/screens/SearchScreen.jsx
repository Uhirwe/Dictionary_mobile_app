import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDictionary } from '../context/HistoryContext';
import SearchBar from '../components/SearchBar';
import WordCard from '../components/WordCard';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import {
  APP_NAME,
  COLORS,
  COMPANY_NAME,
  FONT_SIZES,
  SPACING,
} from '../utils/constants';

/**
 * Main search screen for looking up word definitions.
 */
const SearchScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const { searchHistory, loading, error, searchWord, retrySearch, clearError } =
    useDictionary();

  const handleSearch = async () => {
    clearError();
    const result = await searchWord(searchText);
    if (result) {
      navigation.navigate('WordDetails');
    }
  };

  const handleHistoryPress = async (word) => {
    clearError();
    setSearchText(word);
    const result = await searchWord(word);
    if (result) {
      navigation.navigate('WordDetails');
    }
  };

  const recentSearches = searchHistory.slice(0, 5);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            {APP_NAME}
          </Text>
          <Text style={styles.subtitle}>{COMPANY_NAME}</Text>
        </View>

        <SearchBar
          value={searchText}
          onChangeText={setSearchText}
          onSearch={handleSearch}
          loading={loading}
        />

        {loading ? <LoadingIndicator message="Looking up definition..." /> : null}

        {error ? (
          <ErrorMessage message={error} onRetry={retrySearch} />
        ) : null}

        {recentSearches.length > 0 && !loading ? (
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recent Searches</Text>
            {recentSearches.map((word) => (
              <WordCard
                key={word}
                word={word}
                onPress={() => handleHistoryPress(word)}
                subtitle="Tap to search again"
              />
            ))}
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  header: {
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  recentSection: {
    marginTop: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
});

export default SearchScreen;
