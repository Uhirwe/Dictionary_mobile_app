import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Card } from 'react-native-paper';
import { COLORS, FONT_SIZES, SPACING, TOUCH_TARGET_MIN } from '../utils/constants';

/**
 * Card component for displaying a word in search history or recent searches.
 */
const WordCard = ({ word, onPress, subtitle, showChevron = true }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`Search for ${word}`}
      accessibilityHint="Tap to view word definition"
    >
      <Card style={styles.card} mode="elevated">
        <Card.Content style={styles.content}>
          <View style={styles.textContainer}>
            <Text style={styles.word}>{word}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
          {showChevron ? (
            <Text style={styles.chevron} accessibilityElementsHidden>
              ›
            </Text>
          ) : null}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.sm,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: TOUCH_TARGET_MIN,
    paddingVertical: SPACING.sm,
  },
  textContainer: {
    flex: 1,
  },
  word: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  chevron: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.textLight,
    marginLeft: SPACING.sm,
  },
});

export default WordCard;
