import React, { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import SkeletonLoader from './SkeletonLoader';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Loading state matching reference: skeleton card + spinner + italic message.
 */
const LoadingIndicator = ({
  message = 'Refining results for you...',
  size = 'small',
  variant = 'default',
}) => {
  const { colors, shadow } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        skeletonWrap: {
          marginTop: SPACING.lg,
          alignItems: 'center',
        },
        card: {
          width: '100%',
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          overflow: 'hidden',
          ...shadow.card,
        },
        spinner: {
          marginTop: SPACING.lg,
        },
        skeletonMessage: {
          textAlign: 'center',
          fontSize: FONT_SIZES.md,
          color: colors.primary,
          fontStyle: 'italic',
          marginTop: SPACING.sm,
        },
        container: {
          alignItems: 'center',
          justifyContent: 'center',
          padding: SPACING.lg,
        },
        message: {
          marginTop: SPACING.md,
          fontSize: FONT_SIZES.md,
          color: colors.textSecondary,
          textAlign: 'center',
          fontStyle: 'italic',
        },
      }),
    [colors, shadow]
  );

  if (variant === 'skeleton') {
    return (
      <View
        style={styles.skeletonWrap}
        accessibilityRole="progressbar"
        accessibilityLabel={message}
      >
        <View style={styles.card}>
          <SkeletonLoader compact />
        </View>
        <ActivityIndicator
          size={size}
          color={colors.primaryLight}
          style={styles.spinner}
        />
        {message ? <Text style={styles.skeletonMessage}>{message}</Text> : null}
      </View>
    );
  }

  return (
    <View style={styles.container} accessibilityRole="progressbar">
      <ActivityIndicator size="large" color={colors.primaryLight} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
};

export default LoadingIndicator;
