import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AnimatedPressable from './AnimatedPressable';
import GradientButton from './GradientButton';
import { useTheme } from '../context/ThemeContext';
import { ANIMATION, FONT_SIZES, RADIUS, SPACING } from '../utils/constants';

/**
 * Pill search input with gradient CTA and focus glow transition.
 */
const SearchBar = ({
  value,
  onChangeText,
  onSearch,
  loading = false,
  placeholder = 'Enter an English word',
  autoFocus = false,
}) => {
  const { colors, shadow } = useTheme();
  const borderAnim = useRef(new Animated.Value(0)).current;
  const [focused, setFocused] = React.useState(false);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { gap: SPACING.md },
        inputWrapper: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.surface,
          borderRadius: RADIUS.pill,
          paddingHorizontal: SPACING.md,
          minHeight: 56,
          borderWidth: 1.5,
          gap: SPACING.sm,
        },
        input: {
          flex: 1,
          fontSize: FONT_SIZES.md,
          color: colors.text,
          paddingVertical: SPACING.md,
        },
      }),
    [colors]
  );

  useEffect(() => {
    Animated.timing(borderAnim, {
      toValue: focused ? 1 : 0,
      duration: ANIMATION.fast,
      useNativeDriver: false,
    }).start();
  }, [focused, borderAnim]);

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.borderLight, colors.primaryLight],
  });

  const shadowOpacity = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.06, 0.18],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.inputWrapper,
          shadow.search,
          { borderColor, shadowOpacity },
        ]}
      >
        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color={focused ? colors.primary : colors.textLight}
        />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textLight}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={() => !loading && onSearch()}
          editable={!loading}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel="Search word input"
        />
        {value ? (
          <AnimatedPressable onPress={() => onChangeText('')} scaleTo={0.9}>
            <MaterialCommunityIcons
              name="close-circle"
              size={20}
              color={colors.textLight}
            />
          </AnimatedPressable>
        ) : null}
      </Animated.View>

      <GradientButton
        label="Search"
        onPress={onSearch}
        loading={loading}
        disabled={loading}
      />
    </View>
  );
};

export default SearchBar;
