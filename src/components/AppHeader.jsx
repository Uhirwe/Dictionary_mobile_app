import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { APP_NAME, FONT_SIZES, SPACING } from '../utils/constants';

const AppHeader = ({
  navigation,
  title,
  variant = 'home',
  onBack,
  onMenuPress,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark, toggleTheme, colors, gradients } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          backgroundColor: 'transparent',
          paddingHorizontal: SPACING.md,
          paddingBottom: SPACING.sm,
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        iconButton: {
          width: 44,
          height: 44,
          alignItems: 'center',
          justifyContent: 'center',
        },
        brand: {
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: SPACING.sm,
        },
        logoBox: {
          width: 34,
          height: 34,
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
        },
        brandText: {
          fontSize: FONT_SIZES.lg,
          fontWeight: '800',
          color: colors.headerIcon,
          letterSpacing: -0.3,
        },
        screenTitle: {
          flex: 1,
          textAlign: 'center',
          fontSize: FONT_SIZES.lg,
          fontWeight: '700',
          color: colors.headerIcon,
        },
      }),
    [colors]
  );

  const openDrawer = () => {
    if (onMenuPress) {
      onMenuPress();
      return;
    }
    const drawer =
      navigation?.getParent?.()?.getParent?.()?.openDrawer?.bind(
        navigation.getParent().getParent()
      ) || navigation?.getParent?.()?.openDrawer?.bind(navigation.getParent());
    drawer?.();
  };

  const renderLeft = () => {
    if (variant === 'details' && onBack) {
      return (
        <TouchableOpacity onPress={onBack} style={styles.iconButton}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color={colors.primary}
          />
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity onPress={openDrawer} style={styles.iconButton}>
        <MaterialCommunityIcons
          name="menu"
          size={26}
          color={colors.headerIcon}
        />
      </TouchableOpacity>
    );
  };

  const renderCenter = () => {
    if (variant === 'home') {
      return (
        <View style={styles.brand}>
          <LinearGradient colors={gradients.primary} style={styles.logoBox}>
            <MaterialCommunityIcons
              name="book-search"
              size={18}
              color={colors.surface}
            />
          </LinearGradient>
          <Text style={styles.brandText}>{APP_NAME}</Text>
        </View>
      );
    }
    return <Text style={styles.screenTitle}>{title || APP_NAME}</Text>;
  };

  const renderRight = () => (
    <TouchableOpacity
      onPress={toggleTheme}
      style={styles.iconButton}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      accessibilityRole="button"
    >
      <MaterialCommunityIcons
        name={isDark ? 'weather-sunny' : 'weather-night'}
        size={26}
        color={colors.headerIcon}
      />
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + SPACING.sm }]}>
      <View style={styles.row}>
        {renderLeft()}
        {renderCenter()}
        {renderRight()}
      </View>
    </View>
  );
};

export default AppHeader;
