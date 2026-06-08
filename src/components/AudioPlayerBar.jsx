import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AnimatedPressable from './AnimatedPressable';
import { useTheme } from '../context/ThemeContext';
import {
  AUDIO_PLAYBACK_STATE,
  AUDIO_STATE_LABELS,
  FONT_SIZES,
  RADIUS,
  SPACING,
  ERROR_MESSAGES,
} from '../utils/constants';

/**
 * Bottom audio player with play/pause/stop and status label.
 */
const AudioPlayerBar = ({
  word,
  playbackState = AUDIO_PLAYBACK_STATE.STOPPED,
  hasAudio,
  onPlayPause,
  onStop,
}) => {
  const insets = useSafeAreaInsets();
  const { colors, gradients, shadow } = useTheme();

  const getStateColor = (state) => {
    if (state === AUDIO_PLAYBACK_STATE.PLAYING) return colors.playing;
    if (state === AUDIO_PLAYBACK_STATE.PAUSED) return colors.paused;
    return colors.stopped;
  };

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: colors.surface,
          paddingHorizontal: SPACING.lg,
          paddingTop: SPACING.md,
          borderTopWidth: 1,
          borderTopColor: colors.borderLight,
        },
        left: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.md,
          flex: 1,
        },
        noteCircle: {
          width: 44,
          height: 44,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
        },
        textBlock: { flex: 1 },
        word: {
          fontSize: FONT_SIZES.md,
          fontWeight: '700',
          color: colors.text,
          textTransform: 'capitalize',
        },
        statusRow: {
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: 2,
          gap: SPACING.xs,
        },
        statusDot: {
          width: 7,
          height: 7,
          borderRadius: RADIUS.pill,
        },
        statusLabel: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '700',
        },
        subtitle: {
          fontSize: FONT_SIZES.xs,
          color: colors.textSecondary,
        },
        controls: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
        },
        stopBtn: {
          width: 40,
          height: 40,
          borderRadius: 20,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.errorBackground,
          borderWidth: 1,
          borderColor: colors.errorSoft,
        },
        playBtn: {
          width: 48,
          height: 48,
          borderRadius: 24,
          alignItems: 'center',
          justifyContent: 'center',
        },
        unavailableContainer: {
          backgroundColor: colors.primarySoft,
        },
        unavailableIconCircle: {
          width: 44,
          height: 44,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.surface,
        },
        unavailableText: {
          fontSize: FONT_SIZES.xs,
          color: colors.textSecondary,
          marginTop: 2,
          lineHeight: 16,
          fontWeight: '500',
        },
      }),
    [colors]
  );

  if (!hasAudio) {
    return (
      <View
        style={[
          styles.container,
          styles.unavailableContainer,
          { paddingBottom: insets.bottom + SPACING.sm },
          shadow.card,
        ]}
        accessibilityRole="text"
        accessibilityLabel={ERROR_MESSAGES.NO_AUDIO_AVAILABLE}
      >
        <View style={styles.left}>
          <View style={styles.unavailableIconCircle}>
            <MaterialCommunityIcons
              name="volume-off"
              size={20}
              color={colors.textSecondary}
            />
          </View>
          <View style={styles.textBlock}>
            <Text style={styles.word}>{word}</Text>
            <Text style={styles.unavailableText}>
              {ERROR_MESSAGES.NO_AUDIO_AVAILABLE}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  const isPlaying = playbackState === AUDIO_PLAYBACK_STATE.PLAYING;
  const showStop =
    playbackState === AUDIO_PLAYBACK_STATE.PLAYING ||
    playbackState === AUDIO_PLAYBACK_STATE.PAUSED;

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom + SPACING.sm },
        shadow.card,
      ]}
    >
      <View style={styles.left}>
        <LinearGradient colors={gradients.soft} style={styles.noteCircle}>
          <MaterialCommunityIcons
            name="music-note"
            size={20}
            color={colors.primary}
          />
        </LinearGradient>
        <View style={styles.textBlock}>
          <Text style={styles.word}>{word}</Text>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: getStateColor(playbackState) },
              ]}
            />
            <Text
              style={[
                styles.statusLabel,
                { color: getStateColor(playbackState) },
              ]}
            >
              {AUDIO_STATE_LABELS[playbackState]}
            </Text>
            <Text style={styles.subtitle}>· Pronunciation</Text>
          </View>
        </View>
      </View>

      <View style={styles.controls}>
        {showStop ? (
          <AnimatedPressable
            onPress={onStop}
            scaleTo={0.9}
            accessibilityLabel="Stop pronunciation"
          >
            <View style={styles.stopBtn}>
              <MaterialCommunityIcons
                name="stop"
                size={22}
                color={colors.error}
              />
            </View>
          </AnimatedPressable>
        ) : null}
        <AnimatedPressable
          onPress={onPlayPause}
          scaleTo={0.92}
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
        >
          <LinearGradient colors={gradients.primary} style={styles.playBtn}>
            <MaterialCommunityIcons
              name={isPlaying ? 'pause' : 'play'}
              size={26}
              color={colors.surface}
            />
          </LinearGradient>
        </AnimatedPressable>
      </View>
    </View>
  );
};

export default AudioPlayerBar;
