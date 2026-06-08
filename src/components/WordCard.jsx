import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';
import {
  formatHistoryDateLabel,
  normalizeHistoryItem,
} from '../utils/historyHelpers';

/**
 * History vocabulary card matching reference design.
 */
const WordCard = ({ item, word, phonetic, partOfSpeech, onPress }) => {
  const { colors, shadow } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: colors.surface,
          borderRadius: RADIUS.lg,
          padding: SPACING.lg,
          marginBottom: SPACING.md,
          ...shadow.card,
        },
        dateLabel: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '700',
          color: colors.primaryLight,
          letterSpacing: 0.8,
          marginBottom: SPACING.sm,
        },
        word: {
          fontSize: FONT_SIZES.xl,
          fontWeight: '800',
          color: colors.text,
          textTransform: 'capitalize',
          marginBottom: SPACING.xs,
        },
        phonetic: {
          fontSize: FONT_SIZES.sm,
          color: colors.textSecondary,
          fontStyle: 'italic',
          marginBottom: SPACING.md,
        },
        tagRow: {
          flexDirection: 'row',
          gap: SPACING.sm,
        },
        posTag: {
          backgroundColor: colors.chipActive,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs,
          borderRadius: RADIUS.pill,
        },
        posText: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '600',
          color: colors.primary,
          textTransform: 'capitalize',
        },
        countTag: {
          backgroundColor: colors.chipBackground,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs,
          borderRadius: RADIUS.pill,
        },
        countText: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '500',
          color: colors.textSecondary,
        },
      }),
    [colors, shadow]
  );

  const data = item
    ? normalizeHistoryItem(item)
    : {
        word,
        phonetic: phonetic || '',
        partOfSpeech: partOfSpeech || '',
        searchedAt: null,
        searchCount: 1,
      };

  const displayPhonetic = data.phonetic
    ? `/${data.phonetic.replace(/^\/|\/$/g, '')}/`
    : '';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} accessibilityRole="button">
      <View style={styles.card}>
        <Text style={styles.dateLabel}>
          {formatHistoryDateLabel(data.searchedAt)}
        </Text>
        <Text style={styles.word}>{data.word}</Text>
        {displayPhonetic ? (
          <Text style={styles.phonetic}>{displayPhonetic}</Text>
        ) : null}
        <View style={styles.tagRow}>
          {data.partOfSpeech ? (
            <View style={styles.posTag}>
              <Text style={styles.posText}>{data.partOfSpeech}</Text>
            </View>
          ) : null}
          <View style={styles.countTag}>
            <Text style={styles.countText}>
              {data.searchCount || 1} Search{(data.searchCount || 1) > 1 ? 'es' : ''}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default WordCard;
