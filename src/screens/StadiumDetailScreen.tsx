import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Image } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';

export const StadiumDetailScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Stadium Details</ArenaText>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.heroImageContainer}>
             <View style={styles.heroOverlay}>
                <View style={styles.heroBadge}><ArenaText variant="caption">132,000 Capacity</ArenaText></View>
                <View style={styles.heroWeather}><ArenaText variant="h2">☀️ 20°C</ArenaText></View>
             </View>
          </View>
          
          <ArenaText variant="h1" style={styles.title}>Narendra Modi Stadium</ArenaText>
          
          <View style={styles.averagesSection}>
             <View style={styles.avgBox}>
                <ArenaText variant="caption" style={styles.avgLabel}>1st Innings Avg</ArenaText>
                <ArenaText variant="h2" style={styles.avgValue}>168/6</ArenaText>
                <View style={styles.winProbLine}><View style={[styles.winProbFill, { width: '45%', backgroundColor: Theme.colors.accent }]} /></View>
                <ArenaText variant="caption" style={styles.winStat}>45% Win %</ArenaText>
             </View>
             <View style={styles.avgBox}>
                <ArenaText variant="caption" style={styles.avgLabel}>2nd Innings Avg</ArenaText>
                <ArenaText variant="h2" style={styles.avgValue}>152/8</ArenaText>
                <View style={styles.winProbLine}><View style={[styles.winProbFill, { width: '55%', backgroundColor: Theme.colors.secondary }]} /></View>
                <ArenaText variant="caption" style={styles.winStat}>55% Win %</ArenaText>
             </View>
          </View>

          <View style={styles.section}>
             <ArenaText variant="accent" style={styles.sectionTitle}>PITCH REPORT</ArenaText>
             <ArenaText variant="body" style={styles.description}>
               The huge Narendra Modi Stadium has typically assisted high-scoring affairs with batters getting plenty of joy in the conditions. Black soil offers bounce while red soil assists spinners.
             </ArenaText>
             <View style={styles.pitchConditions}>
                <ConditionItem label="Soil Type" value="Red/Black" />
                <ConditionItem label="Grass Cover" value="4mm" />
                <ConditionItem label="Dew Factor" value="Medium" />
             </View>
          </View>

          <View style={styles.statsGrid}>
             <VenueStat label="Established" value="1982 (Rebuilt 2020)" />
             <VenueStat label="Ends" value="Adani Exhibition End" />
             <VenueStat label="Home Team" value="Gujarat Titans" />
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const ConditionItem = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.conditionItem}>
     <ArenaText variant="caption" style={{ opacity: 0.5 }}>{label}</ArenaText>
     <ArenaText variant="bodyBold" style={{ fontSize: 12 }}>{value}</ArenaText>
  </View>
);

const VenueStat = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.statBox}>
     <ArenaText variant="caption" style={{ opacity: 0.6 }}>{label}</ArenaText>
     <ArenaText variant="bodyBold">{value}</ArenaText>
  </View>
);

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
  },
  scrollContent: {
    padding: Theme.spacing.md,
  },
  heroImageContainer: {
    width: '100%',
    height: 220,
    backgroundColor: '#32344e',
    borderRadius: 24,
    marginBottom: 24,
    overflow: 'hidden',
  },
  heroOverlay: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  averagesSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  avgBox: {
    flex: 1,
    backgroundColor: '#1c2431',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  avgLabel: {
    fontSize: 9,
    opacity: 0.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  avgValue: {
    fontSize: 22,
    marginBottom: 12,
  },
  winProbLine: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  winProbFill: {
    height: '100%',
  },
  winStat: {
    fontSize: 10,
    opacity: 0.7,
  },
  heroWeather: {
    alignSelf: 'flex-end',
  },
  title: {
    fontSize: 32,
    marginBottom: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
    letterSpacing: 1.5,
  },
  description: {
    lineHeight: 24,
    opacity: 0.8,
  },
  pitchConditions: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 12,
  },
  conditionItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.03)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    gap: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingBottom: 40,
  },
  statBox: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 16,
    gap: 4,
  }
});
