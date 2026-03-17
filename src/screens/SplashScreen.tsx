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
    <Svg width="85" height="85" viewBox="0 0 100 100" fill="none">
       {/* Top-Left Square (Grey) */}
       <Rect x="10" y="10" width="55" height="55" rx="4" fill="#D1D5DB" />
       {/* Bottom-Right Square (Cyan) */}
       <Rect x="35" y="35" width="55" height="55" rx="4" fill="#00E5FF" />
       {/* Overlap area - Black Square */}
       <Rect x="35" y="35" width="30" height="30" fill="#000000" />
       {/* Purple line on the left of overlap */}
       <Rect x="37" y="38" width="4" height="24" rx="2" fill="#A855F7" />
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
