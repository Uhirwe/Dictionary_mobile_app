import { useCallback, useEffect, useRef, useState } from 'react';
import { Audio } from 'expo-av';
import { AUDIO_PLAYBACK_STATE, ERROR_MESSAGES } from '../utils/constants';

let globalSound = null;

const stopGlobalSound = async () => {
  if (globalSound) {
    try {
      await globalSound.stopAsync();
      await globalSound.unloadAsync();
    } catch {
      // Sound may already be unloaded
    }
    globalSound = null;
  }
};

/**
 * Manages pronunciation playback with explicit play, pause, and stop states.
 */
export const useAudioPlayer = () => {
  const [playbackState, setPlaybackState] = useState(
    AUDIO_PLAYBACK_STATE.STOPPED
  );
  const [audioError, setAudioError] = useState(null);
  const [activeAudioUrl, setActiveAudioUrl] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const currentUrlRef = useRef(null);

  useEffect(() => {
    const configureAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });
      } catch (error) {
        console.error('Failed to configure audio mode:', error);
      }
    };
    configureAudio();

    return () => {
      stopGlobalSound();
    };
  }, []);

  const resetPlayback = useCallback(() => {
    setPlaybackState(AUDIO_PLAYBACK_STATE.STOPPED);
    setActiveAudioUrl(null);
    setActiveIndex(null);
    currentUrlRef.current = null;
  }, []);

  /**
   * Plays or resumes audio. Toggles pause when the same source is tapped while playing.
   */
  const playAudio = useCallback(
    async (audioUrl, index = 0) => {
      if (!audioUrl || typeof audioUrl !== 'string') {
        setAudioError(ERROR_MESSAGES.NO_AUDIO_AVAILABLE);
        return;
      }

      setAudioError(null);

      try {
        if (globalSound && currentUrlRef.current === audioUrl) {
          const status = await globalSound.getStatusAsync();
          if (status.isLoaded && status.isPlaying) {
            await globalSound.pauseAsync();
            setPlaybackState(AUDIO_PLAYBACK_STATE.PAUSED);
            return;
          }
          if (status.isLoaded) {
            await globalSound.playAsync();
            setPlaybackState(AUDIO_PLAYBACK_STATE.PLAYING);
            setActiveAudioUrl(audioUrl);
            setActiveIndex(index);
            return;
          }
        }

        await stopGlobalSound();

        const { sound } = await Audio.Sound.createAsync(
          { uri: audioUrl },
          { shouldPlay: true }
        );

        globalSound = sound;
        currentUrlRef.current = audioUrl;
        setActiveAudioUrl(audioUrl);
        setActiveIndex(index);
        setPlaybackState(AUDIO_PLAYBACK_STATE.PLAYING);

        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            resetPlayback();
          }
          if (status.error) {
            setAudioError(ERROR_MESSAGES.AUDIO_FAILURE);
            resetPlayback();
          }
        });
      } catch (error) {
        console.error('Audio playback error:', error);
        setAudioError(ERROR_MESSAGES.AUDIO_FAILURE);
        await stopGlobalSound();
        resetPlayback();
      }
    },
    [resetPlayback]
  );

  /**
   * Pauses the currently playing audio without unloading.
   */
  const pauseAudio = useCallback(async () => {
    if (!globalSound) return;

    try {
      const status = await globalSound.getStatusAsync();
      if (status.isLoaded && status.isPlaying) {
        await globalSound.pauseAsync();
        setPlaybackState(AUDIO_PLAYBACK_STATE.PAUSED);
      }
    } catch (error) {
      console.error('Audio pause error:', error);
      setAudioError(ERROR_MESSAGES.AUDIO_FAILURE);
    }
  }, []);

  /**
   * Stops and unloads the current audio completely.
   */
  const stopAudio = useCallback(async () => {
    await stopGlobalSound();
    resetPlayback();
  }, [resetPlayback]);

  const isPlaying = playbackState === AUDIO_PLAYBACK_STATE.PLAYING;
  const isPaused = playbackState === AUDIO_PLAYBACK_STATE.PAUSED;
  const isStopped = playbackState === AUDIO_PLAYBACK_STATE.STOPPED;

  return {
    playbackState,
    isPlaying,
    isPaused,
    isStopped,
    activeAudioUrl,
    activeIndex,
    audioError,
    playAudio,
    pauseAudio,
    stopAudio,
    clearAudioError: () => setAudioError(null),
  };
};
