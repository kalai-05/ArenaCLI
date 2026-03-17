import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Defs, LinearGradient, Stop, G } from 'react-native-svg';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 40;
const CHART_HEIGHT = 150;

interface DataPoint {
  over: number;
  team1: number;
  team2: number;
}

export const TimelineChart = () => {
  const data: DataPoint[] = [
    { over: 9, team1: 18, team2: 6 },
    { over: 10, team1: 10, team2: 4 },
    { over: 11, team1: 8, team2: 12 },
    { over: 12, team1: 14, team2: 8 },
    { over: 13, team1: 11, team2: 15 },
    { over: 14, team1: 13, team2: 11 },
    { over: 15, team1: 16, team2: 9 },
    { over: 16, team1: 15, team2: 7 },
  ];

  const maxVal = 20;
  const barWidth = 6;
  const gap = (CHART_WIDTH - 40) / data.length;

  return (
    <View style={styles.container}>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.accent }]} />
          <ArenaText variant="caption">SA</ArenaText>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.secondary }]} />
          <ArenaText variant="caption">IND</ArenaText>
        </View>
      </View>

      <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
        <Defs>
          <LinearGradient id="gradSA" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={Theme.colors.accent} stopOpacity="1" />
            <Stop offset="100%" stopColor={Theme.colors.accent} stopOpacity="0.2" />
          </LinearGradient>
          <LinearGradient id="gradIND" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={Theme.colors.secondary} stopOpacity="1" />
            <Stop offset="100%" stopColor={Theme.colors.secondary} stopOpacity="0.2" />
          </LinearGradient>
        </Defs>

        {data.map((d, i) => {
          const x = 20 + i * gap;
          const h1 = (d.team1 / maxVal) * (CHART_HEIGHT - 30);
          const h2 = (d.team2 / maxVal) * (CHART_HEIGHT - 30);

          return (
            <G key={i}>
              <Rect 
                x={x} 
                y={CHART_HEIGHT - 20 - h1} 
                width={barWidth} 
                height={h1} 
                fill="url(#gradSA)" 
                rx={2}
              />
              <Rect 
                x={x + barWidth + 2} 
                y={CHART_HEIGHT - 20 - h2} 
                width={barWidth} 
                height={h2} 
                fill="url(#gradIND)" 
                rx={2}
              />
            </G>
          );
        })}
      </Svg>

      <View style={styles.momentumBars}>
        <MomentumBar label="Pressure" percent={39} color={Theme.colors.accent} />
        <MomentumBar label="Momentum" percent={78} color={Theme.colors.secondary} />
      </View>
    </View>
  );
};

const MomentumBar = ({ label, percent, color }: { label: string, percent: number, color: string }) => (
  <View style={styles.momentItem}>
    <View style={styles.momentInfo}>
       <ArenaText variant="caption" style={{ fontSize: 10 }}>{label}</ArenaText>
       <ArenaText variant="caption" style={{ fontSize: 10 }}>{percent}%</ArenaText>
    </View>
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginTop: Theme.spacing.md,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginBottom: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  momentumBars: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  momentItem: {
    flex: 1,
  },
  momentInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  track: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  }
});
