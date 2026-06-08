import { useCallback, useEffect, useRef, useState } from 'react';
import { Audio } from 'expo-av';
import { ERROR_MESSAGES } from '../utils/constants';

let globalSound = null;

/**
 * Stops and unloads the globally active sound instance.
 */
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
 * Custom hook for managing audio pronunciation playback with Expo AV.
 * Ensures only one pronunciation plays at a time across the app.
 */
export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);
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

  /**
   * Plays audio from the given URL. Pauses any currently playing audio first.
   * @param {string} audioUrl - URL of the pronunciation audio
   */
  const playAudio = useCallback(async (audioUrl) => {
    if (!audioUrl || typeof audioUrl !== 'string') {
      setAudioError(ERROR_MESSAGES.INVALID_AUDIO);
      return;
    }

    setAudioError(null);

    try {
      if (globalSound && currentUrlRef.current === audioUrl) {
        const status = await globalSound.getStatusAsync();
        if (status.isLoaded && status.isPlaying) {
          await globalSound.pauseAsync();
          setIsPlaying(false);
          return;
        }
        if (status.isLoaded) {
          await globalSound.playAsync();
          setIsPlaying(true);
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
      setIsPlaying(true);

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
          currentUrlRef.current = null;
        }
        if (status.error) {
          setAudioError(ERROR_MESSAGES.AUDIO_FAILURE);
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error('Audio playback error:', error);
      setAudioError(ERROR_MESSAGES.AUDIO_FAILURE);
      setIsPlaying(false);
      await stopGlobalSound();
    }
  }, []);

  /**
   * Stops the currently playing audio.
   */
  const stopAudio = useCallback(async () => {
    await stopGlobalSound();
    setIsPlaying(false);
    currentUrlRef.current = null;
  }, []);

  return {
    isPlaying,
    audioError,
    playAudio,
    stopAudio,
    clearAudioError: () => setAudioError(null),
  };
};
