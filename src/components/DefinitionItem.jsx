import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../utils/constants';

/**
 * Displays a single definition with optional example sentence.
 */
const DefinitionItem = ({ definition, example, index }) => {
  if (!definition) {
    return null;
  }

  return (
    <View style={styles.container} accessibilityRole="text">
      <View style={styles.definitionRow}>
        <Text style={styles.index}>{index}.</Text>
        <Text style={styles.definition}>{definition}</Text>
      </View>
      {example ? (
        <Text style={styles.example} accessibilityLabel={`Example: ${example}`}>
          Example: "{example}"
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
    paddingLeft: SPACING.sm,
  },
  definitionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  index: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
    marginRight: SPACING.sm,
    minWidth: 24,
  },
  definition: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: 24,
  },
  example: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    marginTop: SPACING.xs,
    marginLeft: SPACING.lg + SPACING.sm,
    lineHeight: 20,
  },
});

export default DefinitionItem;
