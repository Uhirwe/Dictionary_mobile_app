import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Definition with blue accent bar and optional part-of-speech badge.
 */
const DefinitionItem = ({ definition, example, index, partOfSpeech }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flexDirection: 'row' },
        accentBar: {
          width: 4,
          borderRadius: RADIUS.sm,
          backgroundColor: colors.gold,
          marginRight: SPACING.md,
        },
        content: { flex: 1 },
        medTag: {
          alignSelf: 'flex-start',
          backgroundColor: colors.errorSoft,
          paddingHorizontal: SPACING.sm,
          paddingVertical: 2,
          borderRadius: RADIUS.sm,
          marginBottom: SPACING.sm,
        },
        medTagText: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '700',
          color: colors.error,
        },
        definitionRow: { flexDirection: 'row', alignItems: 'flex-start' },
        index: {
          fontSize: FONT_SIZES.md,
          fontWeight: '700',
          color: colors.primary,
          marginRight: SPACING.sm,
          minWidth: 22,
        },
        definition: {
          flex: 1,
          fontSize: FONT_SIZES.md,
          color: colors.text,
          lineHeight: 24,
        },
        exampleBox: {
          marginTop: SPACING.sm,
          paddingLeft: SPACING.md,
          borderLeftWidth: 2,
          borderLeftColor: colors.border,
          marginLeft: SPACING.lg,
        },
        example: {
          fontSize: FONT_SIZES.sm,
          color: colors.textSecondary,
          fontStyle: 'italic',
          lineHeight: 21,
        },
      }),
    [colors]
  );

  if (!definition) return null;

  return (
    <View style={styles.container}>
      <View style={styles.accentBar} />
      <View style={styles.content}>
        {partOfSpeech ? (
          <View style={styles.medTag}>
            <Text style={styles.medTagText}>{partOfSpeech.toUpperCase()}</Text>
          </View>
        ) : null}
        <View style={styles.definitionRow}>
          <Text style={styles.index}>{index}.</Text>
          <Text style={styles.definition}>{definition}</Text>
        </View>
        {example ? (
          <View style={styles.exampleBox}>
            <Text style={styles.example}>"{example}"</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default DefinitionItem;
