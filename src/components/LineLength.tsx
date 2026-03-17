import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';
import { Svg, Circle, Rect, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface Delivery {
  x: number;
  y: number;
  type: 'wicket' | 'four' | 'dot' | 'run';
}

interface LineLengthProps {
  playerName: string;
  deliveries: Delivery[];
}

export const LineLength: React.FC<LineLengthProps> = ({ playerName, deliveries }) => {
  const chartWidth = width * 0.8;
  const chartHeight = 300;

  return (
    <View style={styles.container}>
      <ArenaText variant="h3" style={styles.title}>{playerName}: Line & Length</ArenaText>
      
      <View style={styles.pitchContainer}>
        <Svg width={chartWidth} height={chartHeight}>
          {/* Pitch area */}
          <Rect x="20" y="20" width={chartWidth - 40} height={chartHeight - 40} fill="rgba(255,255,255,0.05)" />
          
          {/* Stumps (simplified) */}
          <Rect x={chartWidth / 2 - 10} y={chartHeight - 40} width="20" height="5" fill="#ffffff" />

          {/* Guidelines */}
          <Line x1="20" y1={chartHeight * 0.3} x2={chartWidth - 20} y2={chartHeight * 0.3} stroke="rgba(255,255,255,0.1)" strokeDasharray="5,5" />
          <Line x1="20" y1={chartHeight * 0.6} x2={chartWidth - 20} y2={chartHeight * 0.6} stroke="rgba(255,255,255,0.1)" strokeDasharray="5,5" />

          {/* Deliveries */}
          {deliveries.map((d, i) => (
            <Circle 
              key={i} 
              cx={20 + (d.x * (chartWidth - 40))} 
              cy={20 + (d.y * (chartHeight - 40))} 
              r={d.type === 'wicket' ? 6 : 4} 
              fill={getDeliveryColor(d.type)} 
            />
          ))}
        </Svg>
      </View>

      <View style={styles.legend}>
         <LegendItem label="Wicket" color="#ff4d4d" />
         <LegendItem label="Dot" color="#cccccc" />
         <LegendItem label="Bound" color={Theme.colors.secondary} />
      </View>
    </View>
  );
};

const getDeliveryColor = (type: string) => {
  switch (type) {
    case 'wicket': return '#ff4d4d';
    case 'four': return Theme.colors.secondary;
    case 'dot': return '#cccccc';
    default: return '#ffffff';
  }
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
  pitchContainer: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
    overflow: 'hidden',
  },
  legend: {
    flexDirection: 'row',
    marginTop: Theme.spacing.lg,
    gap: 15,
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
