import React, { useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  withDelay,
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp
} from 'react-native-reanimated';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, G, Rect } from 'react-native-svg';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';

import { WagonWheel } from '../components/WagonWheel';

const { width, height } = Dimensions.get('window');

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedG = Animated.createAnimatedComponent(G);

import { useLiveMatchTimeline } from '../hooks/useCricketData';

interface PlayViewScreenProps {
  matchId: string;
  onBack: () => void;
  onBallPress?: () => void;
}

export const PlayViewScreen: React.FC<PlayViewScreenProps> = ({ matchId, onBack, onBallPress }) => {
  const [activeTab, setActiveTab] = React.useState<'ARENA' | 'WAGON' | 'STATS'>('ARENA');
  
  // Real-time polling hook
  const { timeline, matchCard, wagonWheel } = useLiveMatchTimeline(matchId, true);

  const pulse = useSharedValue(1);
  const ballPos = useSharedValue(0); 
  const ballOpacity = useSharedValue(0);
  const pitchScale = useSharedValue(0.9);

  const wagonWheelData = [
    { angle: 45, runs: 4, color: Theme.colors.secondary },
    { angle: 120, runs: 6, color: Theme.colors.accent },
    { angle: 220, runs: 1, color: '#ffffff' },
    { angle: 300, runs: 4, color: Theme.colors.secondary },
    { angle: 10, runs: 1, color: '#ffffff' },
  ];

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1.2, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    const deliverBall = () => {
      ballPos.value = 0;
      ballOpacity.value = 1;
      ballPos.value = withSequence(
        withTiming(0.4, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) }),
        withTiming(1, { duration: 800, easing: Easing.bezier(0.25, 0.1, 0.25, 1) })
      );
      
      setTimeout(() => {
        ballOpacity.value = withTiming(0, { duration: 300 });
      }, 1500);
    };

    deliverBall();
    const interval = setInterval(deliverBall, 4000);
    
    pitchScale.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.back(1.5)) });

    return () => clearInterval(interval);
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 0.8 / pulse.value
  }));

  const ballStyle = useAnimatedStyle(() => {
    const x = 180 + ballPos.value * 20;
    const y = 380 - ballPos.value * 200;
    const s = 1 + ballPos.value * 0.5;
    
    return {
      transform: [
        { translateX: x },
        { translateY: y },
        { scale: s }
      ],
      opacity: ballOpacity.value
    };
  });

  const ballShadowStyle = useAnimatedStyle(() => {
    const x = 180 + ballPos.value * 20;
    const y = 385 - ballPos.value * 50;
    
    return {
      transform: [
        { translateX: x + 4 },
        { translateY: y },
        { scaleX: 1.2 }
      ],
      opacity: ballOpacity.value * 0.3
    };
  });

  const pitchAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pitchScale.value }],
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.backgroundMesh}>
         <View style={[styles.meshGradient, { top: -100, left: -50, backgroundColor: '#1c2431' }]} />
         <View style={[styles.meshGradient, { bottom: -100, right: -50, backgroundColor: '#0d1117' }]} />
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2" style={{ color: 'white' }}>←</ArenaText>
          </TouchableOpacity>
          
          <View style={styles.liveIndicator}>
            <Animated.View style={[styles.pulseDot, pulseStyle]} />
            <View style={styles.liveDot} />
            <ArenaText variant="caption" style={styles.liveText}>LIVE</ArenaText>
          </View>

          <View style={styles.headerRight}>
             <ArenaText variant="caption" style={{ opacity: 0.6 }}>4th T20I</ArenaText>
          </View>
        </View>

        <Animated.View entering={FadeInUp.delay(300)} style={styles.scoreContainer}>
           <View style={styles.teamScore}>
              <ArenaText variant="h1" style={styles.scoreVal}>117/10</ArenaText>
              <ArenaText variant="caption">SOUTH AFRICA</ArenaText>
           </View>
           <View style={styles.divider} />
           <View style={styles.teamScore}>
              <ArenaText variant="h1" style={[styles.scoreVal, { color: Theme.colors.secondary }]}>120/3</ArenaText>
              <ArenaText variant="caption" style={{ textAlign: 'right' }}>INDIA</ArenaText>
           </View>
        </Animated.View>

        <View style={styles.matchStatus}>
           <ArenaText variant="caption" style={styles.statusText}>India needs 112 runs from 25 balls</ArenaText>
        </View>

        <View style={styles.visualizationContainer}>
           {activeTab === 'ARENA' ? (
             <Animated.View style={[styles.pitchContainer, pitchAnimatedStyle]}>
                <Svg width={width} height={400} viewBox={`0 0 ${width} 400`}>
                   <Defs>
                      <LinearGradient id="pitchGrad" x1="0" y1="0" x2="0" y2="1">
                         <Stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
                         <Stop offset="100%" stopColor="#22c55e" stopOpacity="0.05" />
                      </LinearGradient>
                      <LinearGradient id="creaseGrad" x1="0" y1="0" x2="1" y2="0">
                         <Stop offset="0%" stopColor="rgba(255,255,255,0)" />
                         <Stop offset="50%" stopColor="rgba(255,255,255,0.4)" />
                         <Stop offset="100%" stopColor="rgba(255,255,255,0)" />
                      </LinearGradient>
                   </Defs>
                   
                   <Path 
                     d={`M${width*0.2} 350 L${width*0.35} 150 L${width*0.65} 150 L${width*0.8} 350 Z`} 
                     fill="url(#pitchGrad)"
                     stroke="rgba(255,255,255,0.1)"
                   />
                   
                   <Rect x={width*0.34} y={160} width={width*0.32} height={2} fill="url(#creaseGrad)" />
                   <Rect x={width*0.22} y={330} width={width*0.56} height={2} fill="url(#creaseGrad)" />

                   <G transform={`translate(${width*0.5-5}, 145)`}>
                      <Rect width={2} height={15} fill="#fbbf24" x={0} />
                      <Rect width={2} height={15} fill="#fbbf24" x={4} />
                      <Rect width={2} height={15} fill="#fbbf24" x={8} />
                   </G>

                   <G transform={`translate(${width*0.5-8}, 335)`}>
                      <Rect width={3} height={25} fill="#fbbf24" x={0} />
                      <Rect width={3} height={25} fill="#fbbf24" x={6} />
                      <Rect width={3} height={25} fill="#fbbf24" x={12} />
                   </G>

                   <Path 
                     d="M0 380 Q200 400 400 380" 
                     fill="none" 
                     stroke="rgba(255,255,255,0.05)" 
                     strokeWidth={1} 
                   />
                </Svg>

                <Animated.View style={[styles.ballShadow, ballShadowStyle]} />
                <Animated.View style={[styles.ball, ballStyle]} />
             </Animated.View>
           ) : (
             <Animated.View entering={FadeIn.duration(400)} style={{ marginTop: 20 }}>
                <WagonWheel playerName="Hardik Pandya" data={wagonWheelData} />
             </Animated.View>
           )}

           <View style={styles.metricOverlayLeft}>
              <MetricOverlayItem label="Win Prob" value="IND 78%" color={Theme.colors.secondary} />
           </View>
           <View style={styles.metricOverlayRight}>
              <MetricOverlayItem label="Projected" value="215" color={Theme.colors.accent} />
           </View>
        </View>

        <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.bottomCard}>
           <View style={styles.cardHeader}>
              <View style={styles.playerMini}>
                 <View style={styles.avatarMini} />
                 <View>
                    <ArenaText variant="bodyBold">Hardik Pandya</ArenaText>
                    <ArenaText variant="caption">63*(25) • 4s: 5 • 6s: 5</ArenaText>
                 </View>
              </View>
              <View style={styles.bowlerMini}>
                 <ArenaText variant="caption" style={{ textAlign: 'right' }}>Marco Jansen</ArenaText>
                 <ArenaText variant="caption" style={{ textAlign: 'right', opacity: 0.6 }}>2.1-0-24-0</ArenaText>
              </View>
           </View>

           <View style={styles.timelineRow}>
              {['4', '6', '1', '2', '0', 'W'].map((ball, i) => (
                <TouchableOpacity key={i} style={[styles.ballTimeline, ball === 'W' && styles.wicketBall]} onPress={onBallPress}>
                   <ArenaText variant="caption" style={styles.ballText}>{ball}</ArenaText>
                </TouchableOpacity>
              ))}
              <View style={[styles.ballTimeline, styles.nextBall]}>
                 <ArenaText variant="caption" style={{ color: Theme.colors.secondary }}>●</ArenaText>
              </View>
           </View>

           <View style={styles.actionRow}>
              <TouchableOpacity 
                style={[styles.actionBtn, activeTab === 'ARENA' && styles.actionBtnActive]}
                onPress={() => setActiveTab('ARENA')}
              >
                 <ArenaText variant="caption" style={[styles.actionBtnText, activeTab === 'ARENA' && styles.actionBtnTextActive]}>ARENA METRICS</ArenaText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionBtn, activeTab === 'WAGON' && styles.actionBtnActive]}
                onPress={() => setActiveTab('WAGON')}
              >
                 <ArenaText variant="caption" style={[styles.actionBtnText, activeTab === 'WAGON' && styles.actionBtnTextActive]}>WAGON WHEEL</ArenaText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionBtn, activeTab === 'STATS' && styles.actionBtnActive]}
                onPress={() => setActiveTab('STATS')}
              >
                 <ArenaText variant="caption" style={[styles.actionBtnText, activeTab === 'STATS' && styles.actionBtnTextActive]}>SMART STATS</ArenaText>
              </TouchableOpacity>
           </View>
        </Animated.View>

      </SafeAreaView>
    </View>
  );
};

const MetricOverlayItem = ({ label, value, color }: { label: string, value: string, color: string }) => (
  <View style={styles.metricItem}>
     <ArenaText variant="caption" style={styles.metricLabel}>{label}</ArenaText>
     <ArenaText variant="bodyBold" style={{ color }}>{value}</ArenaText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  backgroundMesh: {
    position: 'absolute',
    width: width,
    height: height,
    overflow: 'hidden',
  },
  meshGradient: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width * 0.75,
    opacity: 0.2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backBtn: {
    padding: 10,
    marginLeft: -10,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff4b55',
  },
  pulseDot: {
    position: 'absolute',
    left: 16,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff4b55',
  },
  liveText: {
    color: 'white',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  headerRight: {
    padding: 10,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
    marginTop: 20,
  },
  teamScore: {
    alignItems: 'center',
  },
  scoreVal: {
    fontSize: 32,
    lineHeight: 40,
    fontFamily: Theme.fonts.heading,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  matchStatus: {
    alignItems: 'center',
    marginTop: 10,
  },
  statusText: {
    color: Theme.colors.secondary,
    opacity: 0.9,
  },
  visualizationContainer: {
    flex: 1,
    marginTop: 20,
    alignItems: 'center',
  },
  pitchContainer: {
    width: width,
    height: 400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballShadow: {
    position: 'absolute',
    width: 10,
    height: 4,
    borderRadius: 5,
    backgroundColor: 'black',
  },
  ball: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
    shadowColor: 'white',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  metricOverlayLeft: {
    position: 'absolute',
    left: 20,
    top: 50,
  },
  metricOverlayRight: {
    position: 'absolute',
    right: 20,
    top: 50,
  },
  metricItem: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  metricLabel: {
    fontSize: 9,
    opacity: 0.6,
    marginBottom: 2,
  },
  bottomCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  playerMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarMini: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#32344e',
  },
  bowlerMini: {
    alignItems: 'flex-end',
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 30,
  },
  ballTimeline: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  wicketBall: {
    backgroundColor: '#ff4b55',
  },
  nextBall: {
    backgroundColor: 'rgba(82, 180, 245, 0.1)',
    borderColor: 'rgba(82, 180, 245, 0.4)',
  },
  ballText: {
    fontWeight: 'bold',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  actionBtnActive: {
    backgroundColor: 'rgba(82, 180, 245, 0.1)',
    borderColor: Theme.colors.secondary,
  },
  actionBtnText: {
    fontSize: 10,
    letterSpacing: 0.5,
    opacity: 0.6,
  },
  actionBtnTextActive: {
    fontSize: 10,
    letterSpacing: 0.5,
    color: Theme.colors.secondary,
    fontWeight: 'bold',
  }
});
