import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDictionary } from '../context/HistoryContext';
import AppHeader from '../components/AppHeader';
import WordCard from '../components/WordCard';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import { getHistoryWord } from '../utils/historyHelpers';
import { LinearGradient } from 'expo-linear-gradient';
import FadeInView from '../components/FadeInView';
import { useTheme } from '../context/ThemeContext';
import {
  ERROR_TYPES,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../utils/constants';

const HistoryScreen = ({ navigation }) => {
  const [filterText, setFilterText] = useState('');
  const {
    searchHistory,
    loading,
    error,
    errorType,
    lastSearchTerm,
    searchWord,
    clearHistory,
    retrySearch,
    clearError,
  } = useDictionary();
  const { colors, gradients, shadow } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        headerSection: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm },
        heading: {
          fontSize: FONT_SIZES.xl,
          fontWeight: '800',
          color: colors.text,
          marginBottom: SPACING.xs,
        },
        subheading: {
          fontSize: FONT_SIZES.sm,
          color: colors.textSecondary,
          lineHeight: 20,
          marginBottom: SPACING.md,
        },
        clearButton: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.errorSoft,
          paddingVertical: SPACING.md,
          borderRadius: RADIUS.pill,
          gap: SPACING.sm,
          marginBottom: SPACING.md,
        },
        clearText: {
          color: colors.error,
          fontSize: FONT_SIZES.md,
          fontWeight: '600',
        },
        filterRow: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.surface,
          borderRadius: RADIUS.pill,
          paddingHorizontal: SPACING.md,
          borderWidth: 1,
          borderColor: colors.borderLight,
          ...shadow.search,
        },
        filterInput: {
          flex: 1,
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.sm,
          fontSize: FONT_SIZES.md,
          color: colors.text,
        },
        list: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xl },
        listEmpty: { flexGrow: 1, justifyContent: 'center' },
        empty: { alignItems: 'center', padding: SPACING.xl },
        emptyTitle: {
          fontSize: FONT_SIZES.lg,
          fontWeight: '700',
          color: colors.text,
          marginTop: SPACING.md,
        },
        emptySub: {
          fontSize: FONT_SIZES.md,
          color: colors.textSecondary,
          textAlign: 'center',
          marginTop: SPACING.sm,
        },
        errorWrap: { paddingHorizontal: SPACING.lg },
        cta: {
          borderRadius: RADIUS.xxl,
          padding: SPACING.lg,
          marginTop: SPACING.sm,
          overflow: 'hidden',
          ...shadow.glow,
        },
        ctaTitle: {
          fontSize: FONT_SIZES.lg,
          fontWeight: '800',
          color: colors.surface,
          marginBottom: SPACING.xs,
        },
        ctaText: {
          fontSize: FONT_SIZES.sm,
          color: 'rgba(255,255,255,0.9)',
          lineHeight: 20,
          marginBottom: SPACING.md,
        },
        ctaImage: {
          position: 'absolute',
          bottom: -10,
          right: -10,
          opacity: 0.5,
        },
      }),
    [colors, shadow]
  );

  const filteredHistory = useMemo(() => {
    if (!filterText.trim()) return searchHistory;
    const q = filterText.trim().toLowerCase();
    return searchHistory.filter((item) =>
      getHistoryWord(item).toLowerCase().includes(q)
    );
  }, [searchHistory, filterText]);

  const handleWordPress = async (word) => {
    clearError();
    const result = await searchWord(word);
    if (result) {
      navigation.getParent()?.getParent()?.navigate('WordDetails', { word });
    }
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all search history?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearHistory },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader navigation={navigation} title="Search History" variant="history" />

      <View style={styles.headerSection}>
        <Text style={styles.heading}>Recent Vocabulary</Text>
        <Text style={styles.subheading}>
          Keep track of the words you've explored. Repetition is the key to
          mastery.
        </Text>

        {searchHistory.length > 0 ? (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearHistory}
            accessibilityRole="button"
          >
            <MaterialCommunityIcons name="delete-outline" size={18} color={colors.error} />
            <Text style={styles.clearText}>Clear History</Text>
          </TouchableOpacity>
        ) : null}

        <View style={styles.filterRow}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textLight} />
          <TextInput
            placeholder="Filter history..."
            placeholderTextColor={colors.textLight}
            value={filterText}
            onChangeText={setFilterText}
            style={styles.filterInput}
          />
        </View>
      </View>

      {loading ? <LoadingIndicator message="Fetching word..." /> : null}

      {error ? (
        <View style={styles.errorWrap}>
          <ErrorMessage
            message={error}
            errorType={errorType}
            searchTerm={lastSearchTerm}
            onRetry={errorType !== ERROR_TYPES.VALIDATION ? retrySearch : null}
          />
        </View>
      ) : null}

      <FlatList
        data={filteredHistory}
        keyExtractor={(item, i) => `${getHistoryWord(item)}-${i}`}
        renderItem={({ item }) => (
          <WordCard
            item={item}
            onPress={() => handleWordPress(getHistoryWord(item))}
          />
        )}
        contentContainerStyle={[
          styles.list,
          filteredHistory.length === 0 && styles.listEmpty,
        ]}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons name="history" size={48} color={colors.primaryLight} />
            <Text style={styles.emptyTitle}>No Search History</Text>
            <Text style={styles.emptySub}>
              Words you search for will appear here for quick access.
            </Text>
          </View>
        }
        ListFooterComponent={
          searchHistory.length > 0 ? (
            <FadeInView>
              <LinearGradient
                colors={gradients.health}
                style={styles.cta}
              >
                <Text style={styles.ctaTitle}>Build your lexicon</Text>
                <Text style={styles.ctaText}>
                  Reviewing your search history increases word retention. Continue
                  your journey into the depths of language.
                </Text>
                <View style={styles.ctaImage}>
                  <MaterialCommunityIcons name="bookshelf" size={64} color="rgba(255,255,255,0.4)" />
                </View>
              </LinearGradient>
            </FadeInView>
          ) : null
        }
      />
    </View>
  );
};

export default HistoryScreen;
