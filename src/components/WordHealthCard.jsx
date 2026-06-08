import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FadeInView from './FadeInView';
import { useTheme } from '../context/ThemeContext';
import { FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Gradient feature card showing word richness.
 */
const WordHealthCard = ({ meaningsCount = 0, synonymsCount = 0 }) => {
  const { colors, gradients, shadow } = useTheme();

  const popularity =
    meaningsCount >= 3 || synonymsCount >= 5
      ? 'Very High'
      : meaningsCount >= 2
        ? 'High'
        : 'Moderate';

  return (
    <FadeInView delay={200}>
      <LinearGradient
        colors={gradients.health}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, shadow.glow]}
      >
        <Text style={[styles.title, { color: colors.surface }]}>Word Health</Text>
        <Text style={styles.subtitle}>Popularity: {popularity}</Text>
        <View style={styles.graphic}>
          <MaterialCommunityIcons
            name="chart-timeline-variant"
            size={48}
            color="rgba(255,255,255,0.7)"
          />
        </View>
        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Text style={[styles.buttonText, { color: colors.surface }]}>
            View Usage Trends
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </FadeInView>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.xxl,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: SPACING.md,
  },
  graphic: {
    height: 80,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  button: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
});

export default WordHealthCard;
