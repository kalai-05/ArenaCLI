import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 40;

export const WinProbabilityChart = ({ team1 = 55, team2 = 45, team1Name = 'SA', team2Name = 'IND' }) => {
  return (
    <View style={styles.container}>
      <View style={styles.infoRow}>
         <ArenaText variant="caption">{team1Name} {team1}%</ArenaText>
         <ArenaText variant="caption">{team2Name} {team2}%</ArenaText>
      </View>
      
      <View style={styles.chartWrapper}>
        <View style={[styles.bar, { width: `${team1}%`, backgroundColor: Theme.colors.accent, borderBottomLeftRadius: 3, borderTopLeftRadius: 3 }]} />
        <View style={styles.divider} />
        <View style={[styles.bar, { width: `${team2}%`, backgroundColor: Theme.colors.secondary, borderBottomRightRadius: 3, borderTopRightRadius: 3 }]} />
      </View>

      <View style={styles.statusBox}>
          <ArenaText variant="caption" style={{ opacity: 0.5 }}>India needs 112 runs in 19 balls</ArenaText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  chartWrapper: {
    height: 10,
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
  },
  divider: {
    width: 2,
    height: '100%',
    backgroundColor: '#0d1117',
  },
  statusBox: {
    marginTop: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: Theme.borderRadius.sm,
    paddingVertical: 8,
  }
});
