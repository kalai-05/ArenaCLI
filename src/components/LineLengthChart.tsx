import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Circle, G, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

import { PitchMapPoint } from '../services/mappers';

const { width } = Dimensions.get('window');
const CHART_SIZE = width - 80;

interface BallImpact {
  x: number;
  y: number;
  type: 'wicket' | 'dot' | 'runs' | 'four' | 'six';
}

const IMPACT_COLORS = {
  wicket: '#EF4444',
  dot: '#FFFFFF',
  runs: '#3B82F6',
  four: '#A855F7',
  six: '#EC4899',
};

export const LineLengthChart: React.FC<{ points?: PitchMapPoint[] }> = ({ points = [] }) => {
  const impacts: BallImpact[] = points.length > 0 
    ? points.slice(-10).map(p => ({
        x: p.x,
        y: p.y,
        type: p.isWicket ? 'wicket' : p.isBoundary ? (p.runs >= 6 ? 'six' : 'four') : p.runs === 0 ? 'dot' : 'runs'
      }))
    : [
        { x: 40, y: 120, type: 'six' },
        { x: 30, y: 80, type: 'four' },
        { x: 70, y: 95, type: 'runs' },
        { x: 50, y: 150, type: 'dot' },
        { x: 60, y: 70, type: 'wicket' },
      ];

  const latestPoint = points[points.length - 1];
  const swing = latestPoint?.swing || 1.2;
  const spin = latestPoint?.spin || 4.8;
  const releaseHeight = latestPoint?.releaseHeight || 2.05;

  const zones = [
    { label: 'Full toss', color: 'rgba(82, 180, 245, 0.4)', percent: 16 },
    { label: 'Yorker', color: 'rgba(82, 180, 245, 0.3)', percent: 33 },
    { label: 'Slot', color: 'rgba(82, 180, 245, 0.2)', percent: 25 },
    { label: 'Length', color: 'rgba(82, 180, 245, 0.1)', percent: 26 },
    { label: 'Short', color: 'rgba(28, 36, 49, 0.6)', percent: 5 },
    { label: 'Half Way', color: 'rgba(28, 36, 49, 0.8)', percent: 2 },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.pitchContainer}>
        {/* Labels on the left */}
        <View style={styles.labelsColumn}>
          {zones.map((z, i) => (
            <ArenaText key={i} variant="caption" style={styles.zoneLabel}>{z.label}</ArenaText>
          ))}
        </View>

        <View style={styles.pitchWithPercent}>
            <Svg width={150} height={250}>
                <Defs>
                    {Object.entries(IMPACT_COLORS).map(([type, color]) => (
                        <LinearGradient key={type} id={`grad-${type}`} x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0%" stopColor={color} stopOpacity="1" />
                            <Stop offset="100%" stopColor={color} stopOpacity="0.4" />
                        </LinearGradient>
                    ))}
                </Defs>

                {/* Stumps */}
                <G transform="translate(68, 5)">
                    <Rect x="0" y="0" width="3" height="15" fill="rgba(255,255,255,0.6)" rx="1.5" />
                    <Rect x="5" y="0" width="3" height="15" fill="rgba(255,255,255,0.6)" rx="1.5" />
                    <Rect x="10" y="0" width="3" height="15" fill="rgba(255,255,255,0.6)" rx="1.5" />
                </G>

                {/* Pitch Zones */}
                {zones.map((z, i) => (
                    <Rect 
                        key={i}
                        x="20" 
                        y={25 + (i * 37)} 
                        width="110" 
                        height="37" 
                        fill={z.color} 
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth={0.5}
                    />
                ))}

                {/* Impact Points with inner glow effect simulated by double circles */}
                {impacts.map((p, i) => (
                    <G key={i}>
                        <Circle 
                            cx={20 + p.x} 
                            cy={25 + p.y / 2} 
                            r={8} 
                            fill={IMPACT_COLORS[p.type]} 
                            opacity={0.3}
                        />
                        <Circle 
                            cx={20 + p.x} 
                            cy={25 + p.y / 2} 
                            r={4} 
                            fill={IMPACT_COLORS[p.type]} 
                            stroke="white" 
                            strokeWidth={1.5}
                        />
                    </G>
                ))}
            </Svg>

            {/* Percentage Columns on the right */}
            <View style={styles.percentColumn}>
                {zones.map((z, i) => (
                    <View key={i} style={styles.percentRow}>
                        <View style={[styles.percentBar, { height: (z.percent / 100) * 80 + 37 }]} />
                        <ArenaText style={styles.percentText}>{z.percent}%</ArenaText>
                    </View>
                ))}
            </View>
        </View>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
         <LegendItem color={IMPACT_COLORS.wicket} label="W" />
         <LegendItem color={IMPACT_COLORS.dot} label="0" />
         <LegendItem color={IMPACT_COLORS.runs} label="1,2,3" />
         <LegendItem color={IMPACT_COLORS.four} label="4s" />
         <LegendItem color={IMPACT_COLORS.six} label="6s" />
      </View>

      {/* Advanced Bowling Metrics */}
      <View style={styles.metricsRow}>
         <MetricBox label="Release Point" value={`${releaseHeight.toFixed(2)}m`} />
         <MetricBox label="Swing" value={`${swing.toFixed(1)}°`} />
         <MetricBox label="Spin" value={`${spin.toFixed(1)}°`} />
      </View>
    </View>
  );
};

const MetricBox = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.metricItem}>
    <ArenaText variant="caption" style={styles.metricLabel}>{label}</ArenaText>
    <ArenaText variant="bodyBold" style={styles.metricValue}>{value}</ArenaText>
  </View>
);

const LegendItem = ({ color, label }: { color: string, label: string }) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendDot, { backgroundColor: color }]} />
    <ArenaText variant="caption">{label}</ArenaText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    width: '100%',
  },
  pitchContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 15,
  },
  pitchWithPercent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  percentColumn: {
    paddingTop: 25,
    gap: 0,
  },
  percentRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 37,
    gap: 4,
  },
  percentBar: {
    width: 20,
    backgroundColor: Theme.colors.secondary,
    borderRadius: 2,
    opacity: 0.6,
  },
  percentText: {
    fontSize: 10,
    width: 30,
    opacity: 0.8,
  },
  labelsColumn: {
    paddingTop: 40,
    gap: 22,
    alignItems: 'flex-end',
  },
  zoneLabel: {
    fontSize: 10,
    opacity: 0.6,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
    marginTop: 30,
    backgroundColor: 'rgba(255,255,255,0.03)',
    padding: 12,
    borderRadius: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  metricsRow: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: 9,
    opacity: 0.5,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    color: 'white',
  }
});
