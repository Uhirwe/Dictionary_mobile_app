import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Tag cloud for synonym display on word details.
 */
const SynonymChips = ({ synonyms = [] }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          marginTop: SPACING.md,
          marginBottom: SPACING.sm,
        },
        header: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
          marginBottom: SPACING.sm,
        },
        title: {
          fontSize: FONT_SIZES.md,
          fontWeight: '700',
          color: colors.primary,
        },
        chipRow: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: SPACING.sm,
        },
        chip: {
          backgroundColor: colors.chipBackground,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs + 2,
          borderRadius: RADIUS.pill,
        },
        chipText: {
          fontSize: FONT_SIZES.sm,
          color: colors.textSecondary,
          fontWeight: '500',
        },
      }),
    [colors]
  );

  if (!synonyms.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="relation-many-to-many"
          size={18}
          color={colors.primary}
        />
        <Text style={styles.title}>Synonyms</Text>
      </View>
      <View style={styles.chipRow}>
        {synonyms.slice(0, 10).map((synonym) => (
          <View key={synonym} style={styles.chip}>
            <Text style={styles.chipText}>{synonym}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default SynonymChips;
