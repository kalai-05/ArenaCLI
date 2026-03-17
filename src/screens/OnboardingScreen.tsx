import React from 'react';
import { View, StyleSheet, SafeAreaView, Dimensions, StatusBar } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { ArenaButton } from '../components/ArenaButton';
import { Svg, Path, Rect, G, Defs, LinearGradient, Stop } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

interface OnboardingProps {
  onSignUp: () => void;
  onSignIn: () => void;
}

export const OnboardingScreen: React.FC<OnboardingProps> = ({ onSignUp, onSignIn }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.content}>
          
          {/* Top Header */}
          <Animated.View entering={FadeInDown.delay(200)} style={styles.header}>
            <LogoIcon />
            <ArenaText variant="h3" style={styles.headerTitle}>ARENA</ArenaText>
          </Animated.View>

          {/* Large Hero Graphic */}
          <Animated.View entering={FadeIn.duration(1000)} style={styles.heroContainer}>
            <HeroGraphic />
          </Animated.View>

          {/* Text Section */}
          <View style={styles.textContainer}>
            <Animated.View entering={FadeInDown.delay(400).duration(800).springify()}>
              <ArenaText variant="accent" style={styles.smallHeadline}>YOUR,</ArenaText>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()}>
              <ArenaText variant="accent" style={styles.largeHeadline}>GOD'S EYE VIEW</ArenaText>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(800)}>
              <ArenaText style={styles.description}>
                Arena is a cricket data application, that delivers advanced metrics in real-time
              </ArenaText>
            </Animated.View>
          </View>

          {/* Buttons Footer */}
          <Animated.View entering={FadeInUp.delay(1000)} style={styles.footer}>
            <ArenaButton 
              title="SIGN UP" 
              onPress={onSignUp} 
              variant="primary" 
            />
            <ArenaButton 
              title="SIGN IN" 
              onPress={onSignIn} 
              variant="secondary" 
            />
          </Animated.View>

        </View>
      </SafeAreaView>
    </View>
  );
};

const LogoIcon = () => (
  <View style={styles.logoBox}>
    <Svg width="24" height="24" viewBox="0 0 100 100" fill="none">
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

const HeroGraphic = () => (
  <Svg width={width * 0.7} height={width * 0.7} viewBox="0 0 255 255">
    <Defs>
       <LinearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#cfeafc" />
          <Stop offset="100%" stopColor="#52b4f5" />
       </LinearGradient>
    </Defs>
    <Path 
      d="M0 0 H180 V180 H90 L0 90 Z" 
      fill="#cfeafc" 
      opacity={0.9}
    />
    <Path 
      d="M180 0 L255 75 V255 H75 L0 180 V0 Z"
      fill="none"
    />
    <G transform="translate(180, 0)">
       <Path d="M0 0 L75 75 V255 L0 180 Z" fill="#52b4f5" />
    </G>
    <G transform="translate(0, 180)">
       <Path d="M0 0 L75 75 H255 L180 0 Z" fill="#52b4f5" />
    </G>
    {/* Inner cutout */}
    <Rect x="75" y="75" width="105" height="105" fill={Theme.colors.background} />
    <Rect x="75" y="75" width="1" height="105" fill={Theme.colors.accent} />
    <Rect x="75" y="75" width="105" height="1" fill={Theme.colors.accent} />
  </Svg>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.black,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.xl,
    paddingBottom: Theme.spacing.xl,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: Theme.spacing.md,
  },
  logoBox: {
    width: 32,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'Manrope_400Regular',
    letterSpacing: 1,
  },
  heroContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  textContainer: {
    marginBottom: Theme.spacing.xxl,
  },
  smallHeadline: {
    fontSize: 24,
    fontFamily: 'BebasNeue_400Regular',
  },
  largeHeadline: {
    fontSize: 64,
    lineHeight: 64,
    fontFamily: 'BebasNeue_400Regular',
    marginTop: -4,
    color: Theme.colors.secondary,
    letterSpacing: -2,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.7,
    marginTop: 12,
    maxWidth: '85%',
  },
  footer: {
    gap: 16,
    marginTop: Theme.spacing.lg,
  }
});
