import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Image, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { Svg, Path, G, Circle, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface ComparePlayersScreenProps {
  onBack: () => void;
}

export const ComparePlayersScreen: React.FC<ComparePlayersScreenProps> = ({ onBack }) => {
  const stats = [
    { label: 'Matches', p1: '12', p2: '18' },
    { label: 'Innings', p1: '12', p2: '15' },
    { label: 'Runs', p1: '145', p2: '286' },
    { label: 'Avg', p1: '24.1', p2: '28.6' },
    { label: 'S/R', p1: '142', p2: '252' },
    { label: 'High Score', p1: '34', p2: '67' },
    { label: 'Wickets', p1: '15', p2: '22' },
    { label: 'Economy', p1: '12.5', p2: '9.8' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Compare Players</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Top Heads Comparison */}
          <View style={styles.comparisonHeader}>
             <View style={styles.playerHead}>
                <Image source={{ uri: 'file:///Users/kalai/.gemini/antigravity/brain/e3e91fae-0c32-440f-847c-6603caaa43f0/player_marco_jansen_1773697756033.png' }} style={styles.headImage} />
                <ArenaText variant="bodyBold" style={styles.headName}>M. Jansen</ArenaText>
                <ArenaText variant="caption" style={{ opacity: 0.6 }}>RSA</ArenaText>
             </View>
             
             <View style={styles.vsBadge}>
                <ArenaText variant="bodyBold">VS</ArenaText>
             </View>

             <View style={[styles.playerHead, { alignItems: 'flex-end' }]}>
                <Image source={{ uri: 'file:///Users/kalai/.gemini/antigravity/brain/e3e91fae-0c32-440f-847c-6603caaa43f0/player_hardik_pandya_1773697782096.png' }} style={styles.headImage} />
                <ArenaText variant="bodyBold" style={styles.headName}>H. Pandya</ArenaText>
                <ArenaText variant="caption" style={{ opacity: 0.6 }}>IND</ArenaText>
             </View>
          </View>

          {/* Stats List */}
          <View style={styles.statsCard}>
             {stats.map((s, i) => (
               <View key={i} style={[styles.statRow, i === stats.length - 1 && { borderBottomWidth: 0 }]}>
                  <ArenaText style={[styles.statValue, { color: parseFloat(s.p1) > parseFloat(s.p2) ? Theme.colors.secondary : 'white' }]}>{s.p1}</ArenaText>
                  <ArenaText variant="caption" style={styles.statLabel}>{s.label}</ArenaText>
                  <ArenaText style={[styles.statValue, { textAlign: 'right', color: parseFloat(s.p2) > parseFloat(s.p1) ? Theme.colors.secondary : 'white' }]}>{s.p2}</ArenaText>
               </View>
             ))}
          </View>

          {/* Arena Metric Radar Chart Mockup */}
          <View style={styles.radarCard}>
             <ArenaText variant="accent" style={{ textAlign: 'center', marginBottom: 20 }}>Arena Advantage</ArenaText>
             <View style={styles.radarContainer}>
                <Svg width={200} height={200} viewBox="0 0 200 200">
                    <Circle cx="100" cy="100" r="80" stroke="rgba(255,255,255,0.1)" fill="none" />
                    <Circle cx="100" cy="100" r="60" stroke="rgba(255,255,255,0.05)" fill="none" />
                    <Circle cx="100" cy="100" r="40" stroke="rgba(255,255,255,0.05)" fill="none" />
                    {/* Radar Spokes */}
                    {[0, 60, 120, 180, 240, 300].map(angle => (
                      <Line 
                        key={angle}
                        x1="100" y1="100" 
                        x2={100 + 80 * Math.cos(angle * Math.PI / 180)} 
                        y2={100 + 80 * Math.sin(angle * Math.PI / 180)} 
                        stroke="rgba(255,255,255,0.1)" 
                      />
                    ))}
                    {/* Advantage Fill */}
                    <Path 
                      d="M100 40 L160 80 L140 160 L60 160 L40 80 Z" 
                      fill="rgba(82, 180, 245, 0.3)" 
                      stroke={Theme.colors.secondary} 
                      strokeWidth={2}
                    />
                </Svg>
             </View>
             <ArenaText variant="caption" style={{ textAlign: 'center', marginTop: 15, opacity: 0.6 }}>
                Based on current pitch conditions & form
             </ArenaText>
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
  comparisonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  playerHead: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  headImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  headName: {
    fontSize: 18,
  },
  vsBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    zIndex: 10,
  },
  statsCard: {
    backgroundColor: '#1c2431',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  statValue: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    flex: 1,
    textAlign: 'center',
    opacity: 0.6,
    fontSize: 12,
  },
  radarCard: {
    marginTop: 24,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
  },
  radarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  }
});
