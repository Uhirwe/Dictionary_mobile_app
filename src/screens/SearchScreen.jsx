import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDictionary } from '../context/HistoryContext';
import AppHeader from '../components/AppHeader';
import SearchBar from '../components/SearchBar';
import RecentSearchChip from '../components/RecentSearchChip';
import WelcomeCard from '../components/WelcomeCard';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import FadeInView from '../components/FadeInView';
import { getHistoryWord } from '../utils/historyHelpers';
import { useTheme } from '../context/ThemeContext';
import {
  BRAND_TAGLINE,
  ERROR_TYPES,
  FONT_SIZES,
  SPACING,
} from '../utils/constants';

const SearchScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const {
    searchHistory,
    loading,
    error,
    errorType,
    lastSearchTerm,
    searchWord,
    retrySearch,
    clearError,
  } = useDictionary();
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        bgGradient: {
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 320,
        },
        blob1: {
          position: 'absolute',
          top: -40,
          right: -60,
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: colors.gold,
          opacity: 0.18,
        },
        blob2: {
          position: 'absolute',
          top: 120,
          left: -50,
          width: 140,
          height: 140,
          borderRadius: 70,
          backgroundColor: colors.primary,
          opacity: 0.08,
        },
        flex: { flex: 1 },
        scrollContent: {
          paddingHorizontal: SPACING.lg,
          paddingBottom: SPACING.xxl,
        },
        heroTitle: {
          fontSize: FONT_SIZES.hero,
          fontWeight: '800',
          color: colors.primaryDark,
          textAlign: 'center',
          letterSpacing: -0.5,
          lineHeight: 38,
          marginTop: SPACING.md,
          marginBottom: SPACING.sm,
        },
        heroSubtitle: {
          fontSize: FONT_SIZES.md,
          color: colors.textSecondary,
          textAlign: 'center',
          lineHeight: 22,
          marginBottom: SPACING.lg,
          paddingHorizontal: SPACING.sm,
        },
        recentSection: { marginTop: SPACING.md },
        divider: {
          height: 1,
          backgroundColor: colors.border,
          marginBottom: SPACING.lg,
        },
        sectionTitle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '700',
          color: colors.textLight,
          textTransform: 'uppercase',
          letterSpacing: 1.2,
          marginBottom: SPACING.md,
        },
        chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
      }),
    [colors]
  );

  const navigateToDetails = (word) => {
    navigation.getParent()?.getParent()?.navigate('WordDetails', { word });
  };

  const handleSearch = async () => {
    clearError();
    const result = await searchWord(searchText);
    if (result) navigateToDetails(result.word);
  };

  const handleHistoryPress = async (word) => {
    clearError();
    setSearchText(word);
    const result = await searchWord(word);
    if (result) navigateToDetails(result.word);
  };

  const recentSearches = searchHistory.slice(0, 8);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primarySoft, colors.background, colors.background]}
        style={styles.bgGradient}
      />
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <AppHeader navigation={navigation} variant="home" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <FadeInView delay={0}>
            <Text style={styles.heroTitle}>{BRAND_TAGLINE}</Text>
            <Text style={styles.heroSubtitle}>
              Find meanings, pronunciations and examples instantly with our
              modern linguistic database.
            </Text>
          </FadeInView>

          <FadeInView delay={100}>
            <SearchBar
              value={searchText}
              onChangeText={setSearchText}
              onSearch={handleSearch}
              loading={loading}
            />
          </FadeInView>

          {loading ? <LoadingIndicator variant="skeleton" /> : null}

          {!loading && error ? (
            <FadeInView>
              <ErrorMessage
                message={error}
                errorType={errorType}
                searchTerm={lastSearchTerm}
                onRetry={
                  errorType !== ERROR_TYPES.VALIDATION ? retrySearch : null
                }
              />
            </FadeInView>
          ) : null}

          {!loading && !error ? <WelcomeCard /> : null}

          {recentSearches.length > 0 && !loading ? (
            <FadeInView delay={400} style={styles.recentSection}>
              <View style={styles.divider} />
              <Text style={styles.sectionTitle}>Recent Searches</Text>
              <View style={styles.chipRow}>
                {recentSearches.map((item) => {
                  const word = getHistoryWord(item);
                  return (
                    <RecentSearchChip
                      key={word}
                      word={word}
                      onPress={() => handleHistoryPress(word)}
                    />
                  );
                })}
              </View>
            </FadeInView>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default SearchScreen;
