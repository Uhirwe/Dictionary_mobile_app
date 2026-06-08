import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { ERROR_TYPES, FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Error cards matching reference mockups (not found, offline, validation).
 */
const ErrorMessage = ({
  message,
  onRetry,
  retryLabel = 'Retry Search',
  errorType,
  searchTerm,
}) => {
  const { colors, shadow } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          padding: SPACING.lg,
          marginTop: SPACING.lg,
          alignItems: 'center',
          ...shadow.card,
        },
        illustrationBox: {
          width: 120,
          height: 120,
          borderRadius: RADIUS.lg,
          backgroundColor: colors.primarySoft,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: SPACING.md,
        },
        iconCircle: {
          width: 72,
          height: 72,
          borderRadius: 36,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: SPACING.md,
        },
        offlineCircle: { backgroundColor: colors.errorSoft },
        warnCircle: { backgroundColor: colors.accentSoft },
        title: {
          fontSize: FONT_SIZES.xl,
          fontWeight: '800',
          color: colors.text,
          marginBottom: SPACING.sm,
          textAlign: 'center',
        },
        message: {
          fontSize: FONT_SIZES.md,
          color: colors.textSecondary,
          textAlign: 'center',
          lineHeight: 22,
          marginBottom: SPACING.md,
          paddingHorizontal: SPACING.sm,
        },
        retryButton: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.primary,
          paddingHorizontal: SPACING.xl,
          paddingVertical: SPACING.md,
          borderRadius: RADIUS.pill,
          gap: SPACING.sm,
          ...shadow.button,
        },
        outlineButton: {
          backgroundColor: colors.surface,
          borderWidth: 1.5,
          borderColor: colors.primary,
          shadowOpacity: 0,
          elevation: 0,
        },
        retryText: {
          color: colors.surface,
          fontSize: FONT_SIZES.md,
          fontWeight: '700',
        },
        outlineText: {
          color: colors.primary,
        },
      }),
    [colors, shadow]
  );

  if (!message) return null;

  const isNotFound = errorType === ERROR_TYPES.WORD_NOT_FOUND;
  const isOffline = errorType === ERROR_TYPES.NO_INTERNET;
  const isValidation = errorType === ERROR_TYPES.VALIDATION;

  const title = isOffline
    ? 'Connection Lost'
    : isNotFound
      ? 'Word not found.'
      : isValidation
        ? 'Invalid Input'
        : 'Something went wrong';

  const description = isNotFound && searchTerm
    ? `We couldn't find "${searchTerm}" in our dictionary. Try another search or check the spelling.`
    : isOffline
      ? 'Check your internet connection and try again to access the full dictionary database.'
      : message;

  return (
    <View style={styles.container} accessibilityRole="alert">
      {isNotFound ? (
        <View style={styles.illustrationBox}>
          <MaterialCommunityIcons
            name="book-search-outline"
            size={48}
            color={colors.primaryLight}
          />
        </View>
      ) : (
        <View
          style={[
            styles.iconCircle,
            isOffline ? styles.offlineCircle : styles.warnCircle,
          ]}
        >
          <MaterialCommunityIcons
            name={isOffline ? 'wifi-off' : 'alert-circle-outline'}
            size={32}
            color={isOffline ? colors.error : colors.warning}
          />
        </View>
      )}

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{description}</Text>

      {onRetry ? (
        <TouchableOpacity
          style={[styles.retryButton, isOffline && styles.outlineButton]}
          onPress={onRetry}
          activeOpacity={0.85}
        >
          <MaterialCommunityIcons
            name={isOffline ? 'wifi' : 'refresh'}
            size={18}
            color={isOffline ? colors.primary : colors.surface}
          />
          <Text style={[styles.retryText, isOffline && styles.outlineText]}>
            {isOffline ? 'Reconnect' : retryLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default ErrorMessage;
