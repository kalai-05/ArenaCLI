import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Image, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { AdvancedWagonWheel } from '../components/AdvancedWagonWheel';

const { width } = Dimensions.get('window');

interface MatchSummaryScreenProps {
  onBack: () => void;
}

export const MatchSummaryScreen: React.FC<MatchSummaryScreenProps> = ({ onBack }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Match Summary</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Result Card */}
          <View style={styles.resultCard}>
             <ArenaText variant="accent" style={styles.resultText}>India won by 11 runs</ArenaText>
             <View style={styles.teamsRow}>
                <View style={styles.teamSummary}>
                   <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png' }} style={styles.flagMedium} />
                   <ArenaText variant="h3">IND</ArenaText>
                   <ArenaText variant="h1">231/5</ArenaText>
                   <ArenaText variant="caption">(20.0)</ArenaText>
                </View>
                <View style={styles.vsContainer}>
                   <ArenaText variant="caption">VS</ArenaText>
                </View>
                <View style={[styles.teamSummary, { alignItems: 'flex-end' }]}>
                   <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Flag_of_South_Africa.svg/1200px-Flag_of_South_Africa.svg.png' }} style={styles.flagMedium} />
                   <ArenaText variant="h3">RSA</ArenaText>
                   <ArenaText variant="h1">220/8</ArenaText>
                   <ArenaText variant="caption">(20.0)</ArenaText>
                </View>
             </View>
          </View>

          {/* Player of the Match */}
          <View style={styles.potmCard}>
             <ArenaText variant="caption" style={{ opacity: 0.6, marginBottom: 12 }}>Player of the Match</ArenaText>
             <View style={styles.potmRow}>
                <Image source={{ uri: 'file:///Users/kalai/.gemini/antigravity/brain/e3e91fae-0c32-440f-847c-6603caaa43f0/player_tilak_varma_1773697813189.png' }} style={styles.potmAvatar} />
                <View>
                   <ArenaText variant="h2">Tilak Varma</ArenaText>
                   <ArenaText variant="caption" style={{ color: Theme.colors.secondary }}>107* (47) • SR: 227.6</ArenaText>
                </View>
                <View style={styles.trophyIcon}>
                   <ArenaText style={{ fontSize: 24 }}>🏆</ArenaText>
                </View>
             </View>
          </View>

          {/* Wagon Wheel Summary */}
          <View style={styles.wagonWheelSummary}>
             <ArenaText variant="bodyBold" style={{ marginBottom: 15 }}>Wagon Wheel - Tilak Varma</ArenaText>
             <AdvancedWagonWheel />
          </View>

          {/* Key Stats Buttons */}
          <View style={styles.actionGrid}>
             <TouchableOpacity style={styles.summaryBtn}>
                <ArenaText variant="caption">Full Scorecard</ArenaText>
             </TouchableOpacity>
             <TouchableOpacity style={styles.summaryBtn}>
                <ArenaText variant="caption">In-depth Analysis</ArenaText>
             </TouchableOpacity>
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
    paddingVertical: 15,
  },
  backBtn: {
    width: 40,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  resultCard: {
    backgroundColor: '#1c2431',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  resultText: {
    fontSize: 20,
    marginBottom: 24,
  },
  teamsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  teamSummary: {
    flex: 1,
    gap: 4,
  },
  flagMedium: {
    width: 40,
    height: 28,
    borderRadius: 4,
    marginBottom: 8,
  },
  vsContainer: {
    paddingHorizontal: 20,
  },
  potmCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  potmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  potmAvatar: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  trophyIcon: {
    marginLeft: 'auto',
  },
  wagonWheelSummary: {
    backgroundColor: '#1c2431',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  }
});
