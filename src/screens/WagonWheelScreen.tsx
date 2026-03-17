import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { AdvancedWagonWheel } from '../components/AdvancedWagonWheel';
import { useLiveMatchTimeline } from '../hooks/useCricketData';

const { width } = Dimensions.get('window');

interface WagonWheelScreenProps {
  matchId: string;
  onBack: () => void;
}

export const WagonWheelScreen: React.FC<WagonWheelScreenProps> = ({ matchId, onBack }) => {
  const { wagonWheel } = useLiveMatchTimeline(matchId, true);
  
  // Use the first batsman in timeline as default for demo
  const batsmanName = wagonWheel[0]?.batsmanName || 'Batsman';
  const batsmanRuns = wagonWheel.filter(s => s.batsmanName === batsmanName).reduce((acc, s) => acc + s.runs, 0);
  const batsmanBalls = wagonWheel.filter(s => s.batsmanName === batsmanName).length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Wagon Wheel</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.selectionSection}>
            <ArenaText variant="caption" style={styles.label}>Select Batsmen</ArenaText>
            <TouchableOpacity style={styles.selector}>
               <ArenaText>{batsmanName}</ArenaText>
               <ArenaText variant="caption" style={{ opacity: 0.5 }}>▼</ArenaText>
            </TouchableOpacity>
          </View>

          <View style={styles.statsCard}>
            <View style={styles.mainStats}>
               <ArenaText variant="h1" style={styles.scoreText}>{batsmanRuns}<ArenaText variant="body" style={{ opacity: 0.6 }}> ({batsmanBalls})</ArenaText></ArenaText>
               <ArenaText variant="caption" style={styles.boundaryStats}>
                 {wagonWheel.filter(s => s.batsmanName === batsmanName && s.runs === 4).length} (4s) - {wagonWheel.filter(s => s.batsmanName === batsmanName && s.runs === 6).length} (6s)
               </ArenaText>
            </View>
          </View>

          <View style={styles.chartContainer}>
            <AdvancedWagonWheel shots={wagonWheel} />
          </View>

          <View style={styles.legend}>
            <LegendItem color={Theme.colors.secondary} label="1,2,3" />
            <LegendItem color="#A855F7" label="4s" />
            <LegendItem color="#EC4899" label="6s" />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const LegendItem = ({ color, label }: { color: string, label: string }) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendDot, { backgroundColor: color }]} />
    <ArenaText variant="caption">{label}</ArenaText>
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
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backBtn: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  selectionSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    opacity: 0.6,
  },
  selector: {
    height: 48,
    backgroundColor: '#32344e',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  statsCard: {
    backgroundColor: '#1c2431',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    marginBottom: 20,
  },
  mainStats: {
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 24,
    marginBottom: 4,
  },
  boundaryStats: {
    opacity: 0.6,
  },
  chartContainer: {
    backgroundColor: '#0d1117',
    borderRadius: 24,
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  }
});
