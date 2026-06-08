import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

/**
 * Builds a StyleSheet from theme colors so styles update on light/dark toggle.
 */
export const useThemedStyles = (styleFactory) => {
  const { colors, shadow } = useTheme();
  return useMemo(
    () => StyleSheet.create(styleFactory(colors, shadow)),
    [colors, shadow, styleFactory]
  );
};
