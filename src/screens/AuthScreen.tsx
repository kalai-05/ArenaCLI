import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Dimensions } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp, SlideInUp } from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { ArenaButton } from '../components/ArenaButton';
import { ArenaInput } from '../components/ArenaInput';
import { Svg, Path, Rect, Defs, RadialGradient, Stop, G } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

interface AuthScreenProps {
  initialMode: 'signin' | 'signup';
  onSuccess: () => void;
  onBack: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ initialMode, onSuccess, onBack }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Dynamic Background Glow */}
      <View style={styles.glowContainer}>
        <Svg height={height * 0.45} width={width} style={styles.glowSvg}>
          <Defs>
            <RadialGradient id="grad" cx="20%" cy="10%" rx="80%" ry="80%" gradientUnits="userSpaceOnUse">
              <Stop offset="0%" stopColor="#4A3B8C" stopOpacity="0.3" />
              <Stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width={width} height={height * 0.45} fill="url(#grad)" />
        </Svg>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={styles.header}>
            <View style={styles.logoRow}>
               <LogoIcon />
               <ArenaText style={styles.headerTitle}>ARENA</ArenaText>
            </View>
          </View>

          <View style={styles.form}>
            <Animated.View entering={FadeInDown.delay(200)} style={styles.titleContainer}>
              <ArenaText style={styles.headline}>
                {mode === 'signup' ? 'REGISTER YOUR PROFILE' : 'SIGN IN WITH YOUR ARENA ID'}
              </ArenaText>
              
              {/* JOIN/SIGN IN Animation as requested: "mela ithuku kela vaara maari" */}
              <Animated.View 
                key={mode} 
                entering={SlideInUp.duration(1000).springify()}
              >
                <ArenaText variant="accent" style={styles.mainTitle}>
                  {mode === 'signup' ? 'JOIN' : 'SIGN IN'}
                </ArenaText>
              </Animated.View>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(600)} style={styles.lowerFormContainer}>
              <View style={styles.inputs}>
                {mode === 'signup' && (
                  <>
                    <ArenaInput placeholder="First Name" />
                    <ArenaInput placeholder="Last Name" />
                  </>
                )}
                <ArenaInput 
                  placeholder="Email" 
                  keyboardType="email-address" 
                  autoCapitalize="none" 
                  placeholderTextColor="rgba(255,255,255,0.4)" 
                />
                <ArenaInput 
                  placeholder="Password" 
                  secureTextEntry 
                  placeholderTextColor="rgba(255,255,255,0.4)" 
                />

                <ArenaText variant="caption" style={styles.hint}>
                  We store your preferences, so that you may receive live, personalised notifications
                </ArenaText>
              </View>

              <TouchableOpacity style={styles.forgotBtn}>
                <ArenaText variant="caption" style={styles.forgotText}>Forgot password?</ArenaText>
              </TouchableOpacity>

              <View style={styles.btnWrapper}>
                <ArenaButton 
                  title={mode === 'signup' ? 'CREATE ACCOUNT' : 'SIGN IN'}
                  onPress={onSuccess}
                  variant="primary"
                  style={styles.mainBtn}
                />
              </View>

              <View style={styles.footerContainer}>
                 <ArenaText style={styles.footerText}>
                   Your ARENA account is now ARENA ID. If you've signed into the app before, use the same credentials here. otherwise create your account <ArenaText onPress={() => setMode(mode === 'signin' ? 'signup' : 'signin')} style={styles.linkText}>here</ArenaText>
                 </ArenaText>
              </View>
            </Animated.View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const LogoIcon = () => (
    <Svg width="32" height="32" viewBox="0 0 100 100" fill="none">
       {/* Top-Left Square (Grey) */}
       <Rect x="10" y="10" width="55" height="55" rx="4" fill="#D1D5DB" />
       {/* Bottom-Right Square (Cyan) */}
       <Rect x="35" y="35" width="55" height="55" rx="4" fill="#00E5FF" />
       {/* Overlap area - Black Square */}
       <Rect x="35" y="35" width="30" height="30" fill="#000000" />
       {/* Purple line on the left of overlap */}
       <Rect x="37" y="38" width="4" height="24" rx="2" fill="#A855F7" />
    </Svg>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
  },
  glowContainer: {
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 0,
  },
  glowSvg: {
    opacity: 0.8,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    zIndex: 1,
  },
  header: {
    paddingVertical: 20,
    marginBottom: 40,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: Theme.fonts.heading,
    letterSpacing: 2,
    color: 'white',
  },
  form: {
    flex: 1,
  },
  titleContainer: {
    marginBottom: 50,
  },
  headline: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
    width: '100%',
    marginBottom: -10,
    opacity: 0.9,
    fontFamily: Theme.fonts.subheading,
  },
  mainTitle: {
    fontSize: 170,
    fontFamily: Theme.fonts.accent,
    color: Theme.colors.secondary,
    textAlign: 'right',
    marginTop: 0,
    letterSpacing: -2,
  },
  lowerFormContainer: {
    marginTop: 20,
  },
  inputs: {
    gap: 10,
  },
  hint: {
    fontSize: 13,
    color: 'white',
    opacity: 0.7,
    marginTop: 15,
    lineHeight: 20,
  },
  forgotBtn: {
    alignItems: 'center',
    marginVertical: 40,
  },
  forgotText: {
    textDecorationLine: 'underline',
    color: 'white',
    opacity: 0.8,
    fontSize: 15,
  },
  btnWrapper: {
    marginTop: 20,
  },
  mainBtn: {
    height: 60,
    borderRadius: 30, 
    borderWidth: 1.5,
    borderColor: Theme.colors.secondary,
    backgroundColor: '#000',
    borderBottomWidth: 1.5, 
  },
  footerContainer: {
    marginTop: 40,
  },
  footerText: {
    fontSize: 13,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'left',
  },
  linkText: {
    color: Theme.colors.secondary,
    textDecorationLine: 'underline',
  }
});
