import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { ANIMATION } from '../utils/constants';

/**
 * Fade + slide-up entrance animation for screen sections.
 */
const FadeInView = ({
  children,
  delay = 0,
  duration = ANIMATION.normal,
  style,
  slideUp = 24,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(slideUp)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay, duration, opacity, translateY]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
};

export default FadeInView;
