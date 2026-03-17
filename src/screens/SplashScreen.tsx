import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSequence, 
  withDelay,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { Svg, Path, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');

const Logo = () => (
  <View style={styles.logoContainer}>
    <Svg width="85" height="87" viewBox="0 0 85 87" fill="none">
      <Path 
        d="M20 20 L65 20 L65 65 L42.5 87 L20 65 Z" 
        fill="white" 
      />
      <Rect x="35" y="35" width="20" height="20" fill={Theme.colors.background} />
      <Path 
        d="M65 20 L85 43.5 L65 65 L65 20Z" 
        fill={Theme.colors.secondary} 
      />
    </Svg>
  </View>
);

export const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const textY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withSequence(
      withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) }),
      withDelay(1000, withTiming(0, { duration: 500 }, (finished) => {
        if (finished) runOnJS(onFinish)();
      }))
    );
    scale.value = withTiming(1, { duration: 1200, easing: Easing.out(Easing.back(1.5)) });
    textY.value = withTiming(0, { duration: 1000, easing: Easing.out(Easing.exp) });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }]
  }));

  const textStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: textY.value }]
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, animatedStyle]}>
        <Logo />
        <Animated.View style={textStyle}>
          <ArenaText variant="h1" style={styles.title}>ARENA</ArenaText>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },
  logoContainer: {
    width: 85,
    height: 87,
  },
  title: {
    fontSize: 57,
    letterSpacing: -0.8,
    fontFamily: 'Manrope_400Regular', // Based on design context
  }
});
