import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from './ArenaText';

interface TeamData {
  name: string;
  score: string;
  wickets: string;
  overs: string;
  logo?: any;
}

interface MatchCardProps {
  matchName: string;
  team1: TeamData;
  team2: TeamData;
  status: string;
  onPress?: () => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({ 
  matchName, 
  team1, 
  team2, 
  status, 
  onPress 
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.header}>
        <ArenaText variant="caption">{matchName}</ArenaText>
        <View style={styles.statusBadge}>
          <ArenaText variant="caption" style={styles.statusText}>{status}</ArenaText>
        </View>
      </View>

      <View style={styles.teamsContainer}>
        <View style={styles.teamRow}>
          <View style={styles.teamInfo}>
            <View style={[styles.flag, { backgroundColor: '#007A33' }]} />
            <ArenaText style={styles.teamName}>{team1.name}</ArenaText>
          </View>
          <View style={styles.scoreContainer}>
            <ArenaText variant="h3">{team1.score}/{team1.wickets}</ArenaText>
            <ArenaText variant="caption">({team1.overs})</ArenaText>
          </View>
        </View>

        <View style={styles.teamRow}>
          <View style={styles.teamInfo}>
            <View style={[styles.flag, { backgroundColor: '#0038A8' }]} />
            <ArenaText style={styles.teamName}>{team2.name}</ArenaText>
          </View>
          <View style={styles.scoreContainer}>
            <ArenaText variant="h3">{team2.score}/{team2.wickets}</ArenaText>
            <ArenaText variant="caption">({team2.overs})</ArenaText>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <ArenaText style={styles.footerText}>India bowl first</ArenaText>
        <ArenaText variant="caption" style={styles.linkText}>See Arena Metrics</ArenaText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  statusBadge: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    color: 'white',
    textTransform: 'uppercase',
  },
  teamsContainer: {
    gap: Theme.spacing.sm,
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    width: 20,
    height: 14,
    borderRadius: 2,
    marginRight: 8,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footer: {
    marginTop: Theme.spacing.md,
    paddingTop: Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    opacity: 0.6,
  },
  linkText: {
    color: Theme.colors.secondary,
    textDecorationLine: 'underline',
  }
});
