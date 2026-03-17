import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, G } from 'react-native-svg';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 40;
const CHART_HEIGHT = 160;

export const WormChart = () => {
  // Mock data for Worm Chart
  const team1Data = [0, 8, 15, 25, 38, 45, 52, 65, 78, 88, 95, 110, 125, 138, 152, 168, 185, 200, 215, 230];
  const team2Data = [0, 12, 22, 35, 42, 55, 68, 75, 82, 98, 105, 115, 128, 145, 158, 172, 188, 195, 205, 218];
  
  const maxOvers = 20;
  const maxRuns = 250;
  
  const getPath = (data: number[]) => {
    return data.map((runs, i) => {
      const x = (i / maxOvers) * CHART_WIDTH;
      const y = CHART_HEIGHT - (runs / maxRuns) * (CHART_HEIGHT - 40) - 20;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  return (
    <View style={styles.container}>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.accent }]} />
          <ArenaText variant="caption">SA 232/6</ArenaText>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.secondary }]} />
          <ArenaText variant="caption">IND 221/4</ArenaText>
        </View>
      </View>

      <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
        <Defs>
            <LinearGradient id="wormGradSA" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0%" stopColor={Theme.colors.accent} stopOpacity="0.5" />
                <Stop offset="100%" stopColor={Theme.colors.accent} stopOpacity="1" />
            </LinearGradient>
            <LinearGradient id="wormGradIND" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0%" stopColor={Theme.colors.secondary} stopOpacity="0.5" />
                <Stop offset="100%" stopColor={Theme.colors.secondary} stopOpacity="1" />
            </LinearGradient>
        </Defs>

        {/* Grid lines */}
        {[0, 50, 100, 150, 200].map((r, i) => (
           <G key={i}>
              <Path 
                d={`M 0 ${CHART_HEIGHT - 20 - (r/maxRuns)*(CHART_HEIGHT-40)} L ${CHART_WIDTH} ${CHART_HEIGHT - 20 - (r/maxRuns)*(CHART_HEIGHT-40)}`}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
           </G>
        ))}

        <Path 
          d={getPath(team1Data)} 
          fill="none" 
          stroke="url(#wormGradSA)" 
          strokeWidth="3" 
          strokeLinecap="round" 
        />
        <Path 
          d={getPath(team2Data)} 
          fill="none" 
          stroke="url(#wormGradIND)" 
          strokeWidth="3" 
          strokeLinecap="round" 
        />

        {/* Current progress dot */}
        <Circle 
          cx={(team2Data.length / maxOvers) * CHART_WIDTH} 
          cy={CHART_HEIGHT - (team2Data[team2Data.length-1] / maxRuns) * (CHART_HEIGHT - 40) - 20} 
          r={4} 
          fill={Theme.colors.secondary}
          stroke="white"
          strokeWidth="2"
        />
      </Svg>

      <View style={styles.xAxis}>
        <ArenaText variant="caption" style={styles.axisLabel}>0</ArenaText>
        <ArenaText variant="caption" style={styles.axisLabel}>5</ArenaText>
        <ArenaText variant="caption" style={styles.axisLabel}>10</ArenaText>
        <ArenaText variant="caption" style={styles.axisLabel}>15</ArenaText>
        <ArenaText variant="caption" style={styles.axisLabel}>20</ArenaText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Theme.spacing.md,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 2,
  },
  axisLabel: {
    opacity: 0.3,
    fontSize: 10,
  }
});
