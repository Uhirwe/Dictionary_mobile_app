import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HistoryProvider } from './context/HistoryContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { RootNavigator } from './navigation/DrawerNavigator';

const AppContent = () => {
  const { isDark, paperTheme, statusBarStyle, colors } = useTheme();

  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <PaperProvider theme={paperTheme}>
      <HistoryProvider>
        <NavigationContainer theme={navigationTheme}>
          <StatusBar style={statusBarStyle} />
          <RootNavigator />
        </NavigationContainer>
      </HistoryProvider>
    </PaperProvider>
  );
};

/**
 * Root application component for LexiTech Dictionary Mobile Application.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
