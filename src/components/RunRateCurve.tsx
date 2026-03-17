import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Circle, G, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 40;
const CHART_HEIGHT = 150;

interface CurvePoint {
  x: number;
  y: number;
  label?: string;
  isOut?: boolean;
}

export const RunRateCurve = () => {
  const points: CurvePoint[] = [
    { x: 0, y: 120 },
    { x: 50, y: 40, label: '6' },
    { x: 100, y: 80, label: '3' },
    { x: 150, y: 90, label: '2' },
    { x: 200, y: 130, label: '0' },
    { x: 250, y: 60, label: '4' },
    { x: 300, y: 110, label: 'W', isOut: true },
  ];

  // Helper to create a smooth bezier path
  const makePath = (pts: CurvePoint[]) => {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
        const cp1x = (pts[i].x + pts[i + 1].x) / 2;
        d += ` Q ${cp1x} ${pts[i].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
    }
    return d;
  };

  return (
    <View style={styles.container}>
      <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
        <Defs>
          <LinearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
             <Stop offset="0%" stopColor={Theme.colors.secondary} />
             <Stop offset="100%" stopColor={Theme.colors.accent} />
          </LinearGradient>
        </Defs>

        {/* The Curve */}
        <Path 
          d={makePath(points)} 
          stroke="url(#lineGrad)" 
          strokeWidth={3} 
          fill="none" 
        />

        {/* Data Points and Labels */}
        {points.map((p, i) => (
          <G key={i}>
            {p.label && (
              <G>
                <Path 
                  d={`M ${p.x} 150 L ${p.x} ${p.y + 10}`} 
                  stroke="rgba(255,255,255,0.1)" 
                  strokeDasharray="2,2"
                />
                <View style={[styles.labelBox, { left: p.x - 10, top: p.y - 40 }]}>
                   <ArenaText variant="caption" style={{ color: p.isOut ? Theme.colors.error : 'white' }}>
                    {p.label}
                   </ArenaText>
                </View>
                <Circle 
                  cx={p.x} 
                  cy={p.y} 
                  r={6} 
                  fill={p.isOut ? Theme.colors.accent : 'white'} 
                  stroke={Theme.colors.background}
                  strokeWidth={2}
                />
              </G>
            )}
          </G>
        ))}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    alignItems: 'center',
  },
  labelBox: {
    position: 'absolute',
    width: 26,
    height: 26,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  }
});
