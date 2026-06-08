import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import {
  buildGradients,
  buildShadow,
  DARK_COLORS,
  LIGHT_COLORS,
  STORAGE_KEYS,
  THEME_MODES,
} from '../utils/constants';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
        if (saved === THEME_MODES.DARK) setIsDark(true);
      } catch (error) {
        console.error('Failed to load theme preference:', error);
      }
    };
    loadTheme();
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      AsyncStorage.setItem(
        STORAGE_KEYS.THEME_MODE,
        next ? THEME_MODES.DARK : THEME_MODES.LIGHT
      ).catch((error) =>
        console.error('Failed to save theme preference:', error)
      );
      return next;
    });
  }, []);

  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
  const gradients = useMemo(() => buildGradients(colors), [isDark]);
  const shadow = useMemo(() => buildShadow(colors), [isDark]);

  const paperTheme = useMemo(() => {
    const base = isDark ? MD3DarkTheme : MD3LightTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        secondary: colors.accent,
        tertiary: colors.gold,
        background: colors.background,
        surface: colors.surface,
        error: colors.error,
      },
    };
  }, [isDark, colors]);

  const value = useMemo(
    () => ({
      isDark,
      toggleTheme,
      colors,
      gradients,
      shadow,
      paperTheme,
      statusBarStyle: isDark ? 'light' : 'dark',
    }),
    [isDark, toggleTheme, colors, gradients, shadow, paperTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
