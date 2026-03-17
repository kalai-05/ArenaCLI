import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';
import { Svg, Circle, Line, Rect } from 'react-native-svg';

const { width } = Dimensions.get('window');
const CHART_SIZE = width * 0.7;

interface WagonWheelProps {
  playerName: string;
  data: { angle: number, runs: number, color: string }[];
}

export const WagonWheel: React.FC<WagonWheelProps> = ({ playerName, data }) => {
  const center = CHART_SIZE / 2;

  return (
    <View style={styles.container}>
      <ArenaText variant="h3" style={styles.title}>{playerName}'s Wagon Wheel</ArenaText>
      
      <View style={styles.chartContainer}>
        <Svg width={CHART_SIZE} height={CHART_SIZE}>
          {/* Ground boundary */}
          <Circle cx={center} cy={center} r={center - 10} stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
          
          {/* Pitch */}
          <Rect x={center - 5} y={center - 20} width="10" height="40" fill="rgba(255,255,255,0.2)" />

          {/* Scoring lines */}
          {data.map((item, index) => {
            const rad = (item.angle - 90) * (Math.PI / 180);
            const x2 = center + (center - 20) * Math.cos(rad);
            const y2 = center + (center - 20) * Math.sin(rad);
            
            return (
              <Line 
                key={index}
                x1={center} 
                y1={center} 
                x2={x2} 
                y2={y2} 
                stroke={item.color} 
                strokeWidth={item.runs === 6 ? 3 : 1}
                strokeDasharray={item.runs === 1 ? "2,2" : ""}
              />
            );
          })}
        </Svg>
      </View>

      <View style={styles.legend}>
         <LegendItem label="1,2,3s" color="#ffffff" />
         <LegendItem label="4s" color={Theme.colors.secondary} />
         <LegendItem label="6s" color={Theme.colors.accent} />
      </View>
    </View>
  );
};

const LegendItem = ({ label, color }: { label: string, color: string }) => (
  <View style={styles.legendItem}>
    <View style={[styles.dot, { backgroundColor: color }]} />
    <ArenaText variant="caption">{label}</ArenaText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.lg,
    alignItems: 'center',
    marginVertical: Theme.spacing.md,
  },
  title: {
    marginBottom: Theme.spacing.lg,
  },
  chartContainer: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: CHART_SIZE / 2,
  },
  legend: {
    flexDirection: 'row',
    marginTop: Theme.spacing.lg,
    gap: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  }
});
