import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AnimatedPressable from './AnimatedPressable';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Animated recent-search chip with press feedback.
 */
const RecentSearchChip = ({ word, onPress }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        chip: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.chipBackground,
          borderWidth: 1,
          borderColor: colors.border,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm,
          borderRadius: RADIUS.pill,
          gap: SPACING.xs,
          marginRight: SPACING.sm,
          marginBottom: SPACING.sm,
        },
        text: {
          fontSize: FONT_SIZES.sm,
          color: colors.primaryDark,
          fontWeight: '600',
          textTransform: 'capitalize',
        },
      }),
    [colors]
  );

  return (
    <AnimatedPressable
      style={styles.chip}
      onPress={onPress}
      scaleTo={0.94}
      accessibilityLabel={`Recent search: ${word}`}
    >
      <MaterialCommunityIcons name="history" size={14} color={colors.primary} />
      <Text style={styles.text}>{word}</Text>
    </AnimatedPressable>
  );
};

export default RecentSearchChip;
