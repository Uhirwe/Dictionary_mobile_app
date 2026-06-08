import React, { useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { ANIMATION } from '../utils/constants';

/**
 * Pressable with smooth scale-down transition on touch.
 */
const AnimatedPressable = ({
  children,
  onPress,
  disabled,
  style,
  scaleTo = 0.96,
  accessibilityLabel,
  accessibilityRole = 'button',
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      damping: ANIMATION.spring.damping,
      stiffness: ANIMATION.spring.stiffness,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onPressIn={() => animateTo(scaleTo)}
      onPressOut={() => animateTo(1)}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export default AnimatedPressable;
