import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { COLORS, FONT_SIZES, SPACING } from '../utils/constants';

/**
 * Reusable error message component with optional retry action.
 */
const ErrorMessage = ({ message, onRetry, retryLabel = 'Retry' }) => {
  if (!message) {
    return null;
  }

  return (
    <View
      style={styles.container}
      accessibilityRole="alert"
      accessibilityLabel={message}
    >
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Button
          mode="contained"
          onPress={onRetry}
          style={styles.retryButton}
          buttonColor={COLORS.primary}
          accessibilityLabel={retryLabel}
          accessibilityRole="button"
        >
          {retryLabel}
        </Button>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.errorBackground,
    borderRadius: 12,
    padding: SPACING.lg,
    marginVertical: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  icon: {
    fontSize: FONT_SIZES.xl,
    marginBottom: SPACING.sm,
  },
  message: {
    fontSize: FONT_SIZES.md,
    color: COLORS.error,
    textAlign: 'center',
    lineHeight: 24,
  },
  retryButton: {
    marginTop: SPACING.md,
    borderRadius: 8,
    minWidth: 120,
  },
});

export default ErrorMessage;
