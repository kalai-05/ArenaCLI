import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';

interface StatsRow {
  date: string;
  team: string;
  score: string | number;
}

export const StatsDetailScreen: React.FC<{ title: string, onBack: () => void }> = ({ title, onBack }) => {
  const data: StatsRow[] = [
    { date: 'Dec 19, 2025', team: 'IND Vs RSA', score: 232 },
    { date: 'Feb 01, 2023', team: 'IND Vs NZ', score: 234 },
    { date: 'Mar 20, 2021', team: 'IND Vs ENG', score: 224 },
    { date: 'Mar 18, 2021', team: 'IND Vs ENG', score: 185 },
    { date: 'Mar 16, 2021', team: 'IND Vs ENG', score: 156 },
  ];

  const average = data.reduce((acc, curr) => acc + Number(curr.score), 0) / data.length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">{title.toUpperCase()}</ArenaText>
          <View style={{ width: 32 }} />
        </View>

        <View style={styles.tableCard}>
          <View style={styles.tableHeader}>
             <ArenaText variant="caption" style={styles.headerCell}>Date</ArenaText>
             <ArenaText variant="caption" style={styles.headerCell}>Team</ArenaText>
             <ArenaText variant="caption" style={[styles.headerCell, { textAlign: 'right' }]}>Score</ArenaText>
          </View>

          <ScrollView style={styles.scroll}>
            {data.map((row, i) => (
              <View key={i} style={styles.row}>
                <ArenaText variant="caption" style={styles.cell}>{row.date}</ArenaText>
                <ArenaText variant="caption" style={styles.cell}>{row.team}</ArenaText>
                <ArenaText variant="bodyBold" style={[styles.cell, { textAlign: 'right' }]}>{row.score}</ArenaText>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
             <ArenaText variant="caption">Average Score</ArenaText>
             <ArenaText variant="h3" style={{ color: 'white' }}>{Math.round(average)}</ArenaText>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.md,
    marginBottom: 20,
  },
  tableCard: {
    backgroundColor: 'rgba(28, 36, 49, 0.8)',
    margin: Theme.spacing.md,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  headerCell: {
    flex: 1,
    opacity: 0.6,
  },
  scroll: {
    maxHeight: 400,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.03)',
  },
  cell: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 2,
    borderTopColor: 'rgba(255,255,255,0.1)',
  }
});
