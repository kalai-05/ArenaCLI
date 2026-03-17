import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, ViewStyle } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { LineLengthChart } from '../components/LineLengthChart';

export const LineLengthScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Line and Length</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.selectionSection}>
            <ArenaText variant="caption" style={styles.label}>Select Bowler</ArenaText>
            <View style={styles.selector}>
               <ArenaText>Marco Jansen</ArenaText>
               <ArenaText variant="caption">▼</ArenaText>
            </View>
          </View>

          <View style={styles.statsCard}>
            <View style={styles.statsRow}>
               <View style={styles.statGroup}>
                  <ArenaText variant="h3">1.2 - 0</ArenaText>
                  <ArenaText variant="caption" style={{ opacity: 0.6 }}> 3 (4s) - 2 (6s)</ArenaText>
               </View>
               <View style={styles.rightActions}>
                  <View style={styles.pillActive}>
                    <ArenaText variant="caption" style={styles.pillText}>LHB</ArenaText>
                  </View>
                  <View style={styles.pillInactive}>
                    <ArenaText variant="caption" style={[styles.pillText, { opacity: 0.4 }]}>RHB</ArenaText>
                  </View>
               </View>
            </View>
          </View>

          <View style={styles.metricsContainer}>
             <View style={styles.metricItem}>
                <ArenaText variant="caption">Seam/Swing <ArenaText variant="bodyBold">1.3°</ArenaText></ArenaText>
             </View>
             <View style={styles.metricItem}>
                <ArenaText variant="caption">Avge. Pace <ArenaText variant="bodyBold">137 <ArenaText variant="caption">km/h</ArenaText></ArenaText></ArenaText>
             </View>
          </View>

          <View style={styles.chartCard}>
             <LineLengthChart />
          </View>

        </ScrollView>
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
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statGroup: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  rightActions: {
    flexDirection: 'row',
    gap: 8,
  },
  pillActive: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  pillInactive: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  metricsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  metricItem: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  chartCard: {
    backgroundColor: '#0d1117',
    borderRadius: 24,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  }
});

