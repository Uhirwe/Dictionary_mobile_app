import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FadeInView from './FadeInView';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Welcome section with soft gradient illustration area.
 */
const WelcomeCard = () => {
  const { colors, gradients, shadow } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          alignItems: 'center',
          marginTop: SPACING.xl,
          paddingHorizontal: SPACING.sm,
        },
        illustration: {
          width: '100%',
          height: 180,
          borderRadius: RADIUS.xxl,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: SPACING.lg,
          overflow: 'hidden',
        },
        innerFrame: {
          width: 110,
          height: 110,
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          alignItems: 'center',
          justifyContent: 'center',
          ...shadow.glow,
        },
        iconGradient: {
          width: 72,
          height: 72,
          borderRadius: 36,
          alignItems: 'center',
          justifyContent: 'center',
        },
        sparkle1: {
          position: 'absolute',
          top: 24,
          right: 32,
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: colors.gold,
          opacity: 0.7,
        },
        sparkle2: {
          position: 'absolute',
          bottom: 28,
          left: 28,
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: colors.primary,
          opacity: 0.25,
        },
        title: {
          fontSize: FONT_SIZES.xl,
          fontWeight: '800',
          color: colors.text,
          textAlign: 'center',
          marginBottom: SPACING.sm,
        },
        subtitle: {
          fontSize: FONT_SIZES.md,
          color: colors.textSecondary,
          textAlign: 'center',
          lineHeight: 22,
          maxWidth: 300,
        },
      }),
    [colors, shadow]
  );

  return (
    <FadeInView delay={300} style={styles.container}>
      <LinearGradient
        colors={gradients.soft}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.illustration}
      >
        <View style={styles.innerFrame}>
          <LinearGradient colors={gradients.primary} style={styles.iconGradient}>
            <MaterialCommunityIcons
              name="book-open-page-variant"
              size={44}
              color={colors.surface}
            />
          </LinearGradient>
        </View>
        <View style={styles.sparkle1} />
        <View style={styles.sparkle2} />
      </LinearGradient>
      <Text style={styles.title}>Your journey begins here</Text>
      <Text style={styles.subtitle}>
        Search for a word to see its definitions, synonyms, and more.
      </Text>
    </FadeInView>
  );
};

export default WelcomeCard;
