import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { IconButton, Text, Snackbar } from 'react-native-paper';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { COLORS, FONT_SIZES, SPACING, TOUCH_TARGET_MIN } from '../utils/constants';

/**
 * Audio pronunciation button with speaker icon.
 * Hidden when no audio sources are available.
 */
const PronunciationButton = ({ audioSources = [], phonetic = '' }) => {
  const { isPlaying, audioError, playAudio, clearAudioError } = useAudioPlayer();
  const [activeIndex, setActiveIndex] = useState(0);

  if (!audioSources || audioSources.length === 0) {
    return null;
  }

  const handlePlay = async (audioUrl, index) => {
    setActiveIndex(index);
    await playAudio(audioUrl);
  };

  return (
    <View style={styles.container}>
      {phonetic ? (
        <Text style={styles.phonetic} accessibilityLabel={`Phonetic spelling ${phonetic}`}>
          {phonetic}
        </Text>
      ) : null}

      <View style={styles.audioRow}>
        {audioSources.map((source, index) => (
          <IconButton
            key={`${source.audio}-${index}`}
            icon={isPlaying && activeIndex === index ? 'pause-circle' : 'volume-high'}
            size={28}
            iconColor={COLORS.primary}
            onPress={() => handlePlay(source.audio, index)}
            style={styles.iconButton}
            accessibilityLabel={
              isPlaying && activeIndex === index
                ? 'Pause pronunciation'
                : `Play pronunciation ${index + 1}`
            }
            accessibilityRole="button"
          />
        ))}
      </View>

      <Snackbar
        visible={!!audioError}
        onDismiss={clearAudioError}
        duration={3000}
        action={{ label: 'Dismiss', onPress: clearAudioError }}
      >
        {audioError}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.sm,
  },
  phonetic: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    marginBottom: SPACING.xs,
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    margin: 0,
    minWidth: TOUCH_TARGET_MIN,
    minHeight: TOUCH_TARGET_MIN,
  },
});

export default PronunciationButton;
