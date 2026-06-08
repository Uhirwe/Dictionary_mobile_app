import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AnimatedPressable from './AnimatedPressable';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING, TOUCH_TARGET_MIN } from '../utils/constants';

/**
 * Gradient CTA button with press animation.
 */
const GradientButton = ({
  label,
  onPress,
  loading = false,
  disabled = false,
  icon = 'arrow-right',
  colors: gradientColors,
}) => {
  const { colors, gradients, shadow } = useTheme();

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.wrap, shadow.button]}
      accessibilityLabel={label}
    >
      <LinearGradient
        colors={gradientColors || gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradient, (disabled || loading) && styles.disabled]}
      >
        {loading ? (
          <ActivityIndicator color={colors.surface} size="small" />
        ) : (
          <View style={styles.row}>
            <Text style={[styles.text, { color: colors.surface }]}>{label}</Text>
            <MaterialCommunityIcons name={icon} size={20} color={colors.surface} />
          </View>
        )}
      </LinearGradient>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  wrap: { borderRadius: RADIUS.pill, overflow: 'hidden' },
  gradient: {
    minHeight: TOUCH_TARGET_MIN + 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.pill,
  },
  disabled: { opacity: 0.8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  text: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});

export default GradientButton;
