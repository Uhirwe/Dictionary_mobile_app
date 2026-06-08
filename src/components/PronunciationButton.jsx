import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Snackbar, Text } from 'react-native-paper';
import AnimatedPressable from './AnimatedPressable';
import { useTheme } from '../context/ThemeContext';
import {
  AUDIO_PLAYBACK_STATE,
  AUDIO_STATE_LABELS,
  FONT_SIZES,
  RADIUS,
  SPACING,
  TOUCH_TARGET_MIN,
  ERROR_MESSAGES,
} from '../utils/constants';

/**
 * Pronunciation controls with multiple sources, play/pause/stop, and status label.
 */
const PronunciationButton = ({
  audioSources = [],
  phonetic = '',
  playbackState = AUDIO_PLAYBACK_STATE.STOPPED,
  activeAudioUrl = null,
  activeIndex = null,
  onPlay,
  onStop,
  audioError = null,
  onClearError,
}) => {
  const { colors, gradients, shadow } = useTheme();

  const getStateColor = (state) => {
    if (state === AUDIO_PLAYBACK_STATE.PLAYING) return colors.playing;
    if (state === AUDIO_PLAYBACK_STATE.PAUSED) return colors.paused;
    return colors.stopped;
  };

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { marginTop: SPACING.xs },
        phonetic: {
          fontSize: FONT_SIZES.lg,
          color: colors.textSecondary,
          fontStyle: 'italic',
          marginBottom: SPACING.md,
        },
        statusBadge: {
          flexDirection: 'row',
          alignItems: 'center',
          alignSelf: 'flex-start',
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.xs + 2,
          borderRadius: RADIUS.pill,
          marginBottom: SPACING.md,
          gap: SPACING.sm,
        },
        statusDot: {
          width: 8,
          height: 8,
          borderRadius: 4,
        },
        statusText: {
          fontSize: FONT_SIZES.sm,
          fontWeight: '700',
          letterSpacing: 0.3,
        },
        controlsRow: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: SPACING.md,
        },
        sourceWrap: {
          alignItems: 'center',
          minWidth: 64,
        },
        playButton: {
          width: 52,
          height: 52,
          borderRadius: 26,
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: TOUCH_TARGET_MIN,
          minHeight: TOUCH_TARGET_MIN,
        },
        pausedButton: {
          opacity: 0.9,
        },
        stopButton: {
          width: 52,
          height: 52,
          borderRadius: 26,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.errorBackground,
          borderWidth: 1.5,
          borderColor: colors.errorSoft,
          minWidth: TOUCH_TARGET_MIN,
          minHeight: TOUCH_TARGET_MIN,
        },
        sourceLabel: {
          fontSize: FONT_SIZES.xs,
          color: colors.textSecondary,
          marginTop: SPACING.xs,
          textAlign: 'center',
          fontWeight: '500',
        },
        noAudioBanner: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
          backgroundColor: colors.primarySoft,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm + 2,
          borderRadius: RADIUS.md,
        },
        noAudioBannerStandalone: {
          marginTop: SPACING.xs,
        },
        noAudioText: {
          flex: 1,
          fontSize: FONT_SIZES.sm,
          color: colors.textSecondary,
          lineHeight: 20,
          fontWeight: '500',
        },
      }),
    [colors]
  );

  const hasAudio = audioSources?.length > 0;
  const showStop =
    playbackState === AUDIO_PLAYBACK_STATE.PLAYING ||
    playbackState === AUDIO_PLAYBACK_STATE.PAUSED;

  const getSourceLabel = (source, index) => {
    if (source?.text?.trim()) {
      return source.text.replace(/^\/|\/$/g, '').slice(0, 8);
    }
    return `Audio ${index + 1}`;
  };

  return (
    <View style={styles.container}>
      {phonetic ? <Text style={styles.phonetic}>{phonetic}</Text> : null}

      {hasAudio ? (
        <>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: `${getStateColor(playbackState)}18` },
            ]}
            accessibilityLabel={`Audio status: ${AUDIO_STATE_LABELS[playbackState]}`}
          >
            <View
              style={[
                styles.statusDot,
                { backgroundColor: getStateColor(playbackState) },
              ]}
            />
            <Text
              style={[styles.statusText, { color: getStateColor(playbackState) }]}
            >
              {AUDIO_STATE_LABELS[playbackState]}
            </Text>
          </View>

          <View style={styles.controlsRow}>
            {audioSources.map((source, index) => {
              const isActive = activeAudioUrl === source.audio;
              const isSourcePlaying =
                isActive && playbackState === AUDIO_PLAYBACK_STATE.PLAYING;
              const isSourcePaused =
                isActive && playbackState === AUDIO_PLAYBACK_STATE.PAUSED;

              return (
                <View key={`${source.audio}-${index}`} style={styles.sourceWrap}>
                  <AnimatedPressable
                    onPress={() => onPlay?.(source.audio, index)}
                    scaleTo={0.92}
                    style={shadow.glow}
                    accessibilityLabel={
                      isSourcePlaying
                        ? `Pause pronunciation ${index + 1}`
                        : `Play pronunciation ${index + 1}`
                    }
                  >
                    <LinearGradient
                      colors={
                        isActive ? gradients.primary : gradients.soft
                      }
                      style={[
                        styles.playButton,
                        isSourcePaused && styles.pausedButton,
                      ]}
                    >
                      <MaterialCommunityIcons
                        name={
                          isSourcePlaying
                            ? 'pause'
                            : isSourcePaused
                              ? 'play'
                              : 'volume-high'
                        }
                        size={24}
                        color={isActive ? colors.surface : colors.primary}
                      />
                    </LinearGradient>
                  </AnimatedPressable>
                  <Text style={styles.sourceLabel}>
                    {getSourceLabel(source, index)}
                  </Text>
                </View>
              );
            })}

            {showStop ? (
              <View style={styles.sourceWrap}>
                <AnimatedPressable
                  onPress={onStop}
                  scaleTo={0.92}
                  accessibilityLabel="Stop pronunciation"
                >
                  <View style={styles.stopButton}>
                    <MaterialCommunityIcons
                      name="stop"
                      size={24}
                      color={colors.error}
                    />
                  </View>
                </AnimatedPressable>
                <Text style={styles.sourceLabel}>Stop</Text>
              </View>
            ) : null}
          </View>
        </>
      ) : (
        <View
          style={[
            styles.noAudioBanner,
            !phonetic && styles.noAudioBannerStandalone,
          ]}
          accessibilityRole="text"
          accessibilityLabel={ERROR_MESSAGES.NO_AUDIO_AVAILABLE}
        >
          <MaterialCommunityIcons
            name="volume-off"
            size={20}
            color={colors.textSecondary}
          />
          <Text style={styles.noAudioText}>
            {ERROR_MESSAGES.NO_AUDIO_AVAILABLE}
          </Text>
        </View>
      )}

      <Snackbar
        visible={!!audioError}
        onDismiss={onClearError}
        duration={3000}
        action={{ label: 'Dismiss', onPress: onClearError }}
      >
        {audioError}
      </Snackbar>
    </View>
  );
};

export default PronunciationButton;
