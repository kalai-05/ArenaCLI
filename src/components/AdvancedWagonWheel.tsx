import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Line, Defs, RadialGradient, Stop, G, Text as SvgText, Rect, Path, Polygon } from 'react-native-svg';
import Animated, { 
  useSharedValue, 
  useAnimatedProps, 
  withTiming, 
  withDelay, 
  withSequence,
  interpolate,
  withRepeat,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

const { width } = Dimensions.get('window');
const SIZE = width * 0.85;
const CENTER = SIZE / 2;
const RADIUS = CENTER - 20;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedG = Animated.createAnimatedComponent(G);

import { WagonWheelShot } from '../services/mappers';

export const AdvancedWagonWheel: React.FC<{ shots?: WagonWheelShot[] }> = ({ shots = [] }) => {
  const shotAngle = useSharedValue(225); 
  const [displayRun, setDisplayRun] = useState('0');
  const ballAnim = useSharedValue(0); 
  const boundaryPulse = useSharedValue(0); 
  const runnerAnim = useSharedValue(0); 
  const popupScale = useSharedValue(0);
  const flashType = useSharedValue('4');
  const [currentMetrics, setCurrentMetrics] = useState({ timing: 73, control: 87 });

  const triggerSimulation = () => {
    ballAnim.value = 0;
    boundaryPulse.value = 0;
    popupScale.value = 0;

    let selectedRun = '1';
    let angle = 0;

    if (shots.length > 0) {
      const shot = shots[Math.floor(Math.random() * shots.length)];
      selectedRun = shot.runs.toString();
      angle = shot.angle;
    } else {
      const angles = [45, 135, 225, 315];
      angle = angles[Math.floor(Math.random() * angles.length)];
      const types: ('1' | '2' | '4' | '6')[] = ['1', '2', '4', '6'];
      selectedRun = types[Math.floor(Math.random() * types.length)];
    }

    shotAngle.value = angle;
    flashType.value = selectedRun;
    runOnJS(setDisplayRun)(selectedRun);
    
    if (shots.length > 0) {
      const activeShot = shots.find(s => s.runs.toString() === selectedRun && s.angle === angle) || shots[0];
      runOnJS(setCurrentMetrics)({ 
        timing: Math.round(activeShot.timing || 70), 
        control: Math.round(activeShot.control || 85) 
      });
    } else {
       runOnJS(setCurrentMetrics)({ 
         timing: 70 + Math.floor(Math.random() * 25), 
         control: 80 + Math.floor(Math.random() * 15) 
       });
    }

    const runCount = parseInt(selectedRun) || 1;
    runnerAnim.value = withRepeat(withTiming(1, { duration: 600 }), runCount * 2, true);

    ballAnim.value = withDelay(500, withTiming(1, { 
      duration: 1200, 
      easing: Easing.out(Easing.quad) 
    }, (finished) => {
      if (finished) {
        if (selectedRun === '4' || selectedRun === '6') {
          boundaryPulse.value = withTiming(1, { duration: 1500, easing: Easing.linear });
        }
        
        popupScale.value = withSequence(
            withTiming(1, { duration: 200 }),
            withDelay(1200, withTiming(0, { duration: 400 }))
        );
      }
    }));
  };

  React.useEffect(() => {
    const interval = setInterval(triggerSimulation, 7000);
    return () => clearInterval(interval);
  }, []);

  const boundaryProps = useAnimatedProps(() => {
    const circumference = 2 * Math.PI * RADIUS;
    const segmentLength = circumference * 0.2;
    return {
      strokeDasharray: `${segmentLength}, ${circumference}`,
      strokeDashoffset: -circumference * boundaryPulse.value,
      opacity: boundaryPulse.value > 0 && boundaryPulse.value < 0.99 ? 1 : 0
    };
  });

  const runnerProps = useAnimatedProps(() => {
    const yPos = CENTER - 18 + (36 * runnerAnim.value);
    return {
      x1: CENTER - 6,
      y1: yPos,
      x2: CENTER + 6,
      y2: yPos,
      opacity: runnerAnim.value > 0 ? 1 : 0
    };
  });

  // Popup props for color coding
  const popupProps = useAnimatedProps(() => {
    let color = '#fab446';
    if (flashType.value === '1') color = '#52b4f5';
    else if (flashType.value === '2') color = '#ff4b55';
    else if (flashType.value === '4') color = '#fab446';
    else if (flashType.value === '6') color = '#53b44c';
    return {
      stroke: color,
      opacity: popupScale.value
    };
  });

  const popupTextProps = useAnimatedProps(() => ({
    opacity: popupScale.value
  }));

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <Defs>
          <RadialGradient id="wheelGrad" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor="#1a2133" stopOpacity="1" />
            <Stop offset="100%" stopColor="#0d1117" stopOpacity="1" />
          </RadialGradient>
        </Defs>

        <Circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        
        <AnimatedCircle 
          cx={CENTER} 
          cy={CENTER} 
          r={RADIUS} 
          stroke={Theme.colors.secondary} 
          strokeWidth="4" 
          fill="none"
          animatedProps={boundaryProps}
          strokeLinecap="round"
          transform={`rotate(${shotAngle.value - 90}, ${CENTER}, ${CENTER})`}
        />

        <Circle cx={CENTER} cy={CENTER} r={RADIUS * 0.6} stroke="rgba(255,255,255,0.05)" fill="none" />
        <Rect 
          x={CENTER - RADIUS * 0.35} 
          y={CENTER - RADIUS * 0.6} 
          width={RADIUS * 0.7} 
          height={RADIUS * 1.2} 
          rx={RADIUS * 0.35} 
          stroke="rgba(255,255,255,0.05)" 
          fill="none" 
        />

        <G opacity={0.2}>
            <Line x1={CENTER} y1={CENTER - RADIUS} x2={CENTER} y2={CENTER + RADIUS} stroke="white" strokeWidth="1" />
            <Line x1={CENTER - RADIUS} y1={CENTER} x2={CENTER + RADIUS} y2={CENTER} stroke="white" strokeWidth="1" />
        </G>

        <Rect x={CENTER - 10} y={CENTER - 20} width={20} height={40} rx={2} fill="#1c2431" stroke="rgba(255,255,255,0.2)" />
        <Polygon points="0,-6 6,0 0,6 -6,0" fill={Theme.colors.secondary} transform={`translate(${CENTER}, ${CENTER - 14})`} />
        <Polygon points="0,-6 6,0 0,6 -6,0" fill={Theme.colors.secondary} transform={`translate(${CENTER}, ${CENTER + 14})`} />

        <AnimatedLine stroke="#ff49db" strokeWidth="4" strokeLinecap="round" animatedProps={runnerProps} />

        <Circle cx={CENTER - 60} cy={CENTER - 90} r={6} fill="rgba(110, 114, 145, 0.4)" />
        <Circle cx={CENTER + 80} cy={CENTER - 100} r={6} fill="rgba(110, 114, 145, 0.4)" />
        <Circle cx={CENTER + 110} cy={CENTER + 60} r={7} fill="rgba(110, 114, 145, 0.4)" />
        <Circle cx={CENTER - 110} cy={CENTER + 20} r={7} fill="rgba(110, 114, 145, 0.4)" />
        <Circle cx={CENTER - 30} cy={CENTER + 140} r={7} fill="rgba(110, 114, 145, 0.4)" />

        <AnimatedLine 
          strokeWidth="3"
          strokeLinecap="round"
          animatedProps={useAnimatedProps(() => {
            const angleRad = (shotAngle.value - 90) * (Math.PI / 180);
            let distMult = 1;
            let color = '#fab446';
            if (flashType.value === '1') { distMult = 0.4; color = '#52b4f5'; }
            else if (flashType.value === '2') { distMult = 0.7; color = '#ff4b55'; }
            else if (flashType.value === '4') { distMult = 1.0; color = '#fab446'; }
            else if (flashType.value === '6') { distMult = 1.15; color = '#53b44c'; }
            const dist = ballAnim.value * RADIUS * distMult;
            return {
              x1: CENTER, y1: CENTER,
              x2: CENTER + Math.cos(angleRad) * dist,
              y2: CENTER + Math.sin(angleRad) * dist,
              opacity: ballAnim.value > 0.05 ? 1 : 0, stroke: color
            };
          })}
        />

        <AnimatedCircle 
          fill="white"
          animatedProps={useAnimatedProps(() => {
            const angleRad = (shotAngle.value - 90) * (Math.PI / 180);
            let distMult = 1;
            if (flashType.value === '1') distMult = 0.4;
            else if (flashType.value === '2') distMult = 0.7;
            else if (flashType.value === '4') distMult = 1.0;
            else if (flashType.value === '6') distMult = 1.15;
            const dist = ballAnim.value * RADIUS * distMult;
            return {
              cx: CENTER + Math.cos(angleRad) * dist,
              cy: CENTER + Math.sin(angleRad) * dist,
              opacity: ballAnim.value > 0 ? 1 : 0,
              r: interpolate(ballAnim.value, [0, 1], [2, 6])
            };
          })}
        />

        {/* BRIGHT OVERLAY POPUP - PLACED AT THE ABSOLUTE END OF SVG TO BE ON TOP */}
        <AnimatedCircle 
          cx={CENTER} 
          cy={CENTER} 
          r={50} 
          fill="#0d1117" // Fully opaque background to hide stumps
          strokeWidth="4"
          animatedProps={popupProps}
        />
        <AnimatedG animatedProps={popupTextProps}>
           <SvgText 
              x={CENTER} 
              y={CENTER + 22} 
              fill="white" 
              fontSize="64" 
              fontWeight="900" 
              textAnchor="middle"
           >
             {displayRun}
           </SvgText>
        </AnimatedG>
      </Svg>

      <View style={styles.metricsOverlay}>
          <View style={styles.pillBadge}>
              <ArenaText variant="caption" style={{ color: 'white' }}>Timing <ArenaText variant="caption" style={{ color: Theme.colors.secondary, fontWeight: 'bold' }}>{currentMetrics.timing}%</ArenaText></ArenaText>
          </View>
          <View style={styles.pillBadge}>
              <ArenaText variant="caption" style={{ color: 'white' }}>Control <ArenaText variant="caption" style={{ color: Theme.colors.secondary, fontWeight: 'bold' }}>{currentMetrics.control}%</ArenaText></ArenaText>
          </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
  },
  metricsOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: SIZE,
    position: 'absolute',
    bottom: -15, 
    paddingHorizontal: 15,
  },
  pillBadge: {
    backgroundColor: 'rgba(28, 36, 49, 0.95)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#2b344d',
  }
});
