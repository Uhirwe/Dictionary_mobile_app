import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { RADIUS, SPACING } from '../utils/constants';

/**
 * Skeleton placeholder blocks inside a card.
 */
const SkeletonLoader = ({ compact = false }) => {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(0.35)).current;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          padding: SPACING.lg,
        },
        compact: {
          padding: SPACING.md,
        },
        bone: {
          backgroundColor: colors.border,
          borderRadius: RADIUS.sm,
        },
        topRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: SPACING.md,
        },
        titleBone: {
          height: 28,
          width: '55%',
        },
        circleBone: {
          width: 36,
          height: 36,
          borderRadius: 18,
        },
        phoneticBone: {
          height: 16,
          width: '35%',
          marginBottom: SPACING.md,
        },
        chipRow: {
          flexDirection: 'row',
          gap: SPACING.sm,
          marginBottom: SPACING.lg,
        },
        chipBone: {
          height: 26,
          width: 72,
          borderRadius: RADIUS.pill,
        },
        lineBone: {
          height: 12,
          width: '100%',
          marginBottom: SPACING.sm,
        },
        lineShort: {
          height: 12,
          width: '65%',
        },
      }),
    [colors]
  );

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.75, duration: 900, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.35, duration: 900, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  const bone = (style) => (
    <Animated.View style={[styles.bone, style, { opacity }]} />
  );

  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={styles.topRow}>
        {bone(styles.titleBone)}
        {bone(styles.circleBone)}
      </View>
      {bone(styles.phoneticBone)}
      <View style={styles.chipRow}>
        {bone(styles.chipBone)}
        {bone(styles.chipBone)}
      </View>
      {bone(styles.lineBone)}
      {bone(styles.lineBone)}
      {bone(styles.lineShort)}
    </View>
  );
};

export default SkeletonLoader;
