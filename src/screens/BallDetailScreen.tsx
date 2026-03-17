import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Image, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { Gauge } from '../components/Gauge';
import { Svg, Path, Circle, Rect, G } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface BallDetailScreenProps {
  onBack: () => void;
  ballData?: any;
}

export const BallDetailScreen: React.FC<BallDetailScreenProps> = ({ onBack, ballData }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">Ball Detail</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Pitch Visualization at top */}
          <View style={styles.pitchCard}>
             <View style={styles.pitchHeader}>
                <ArenaText variant="caption">16.5 - SIX</ArenaText>
                <ArenaText variant="caption" style={{ color: Theme.colors.secondary }}>92m</ArenaText>
             </View>
             
             {/* Simple Top Down Pitch for Ball landing */}
             <View style={styles.pitchPlot}>
                <Svg width={width - 80} height={120} viewBox="0 0 300 120">
                    <Rect x="0" y="20" width="300" height="80" fill="rgba(82, 180, 245, 0.1)" stroke="rgba(255,255,255,0.1)" />
                    <Rect x="40" y="20" width="220" height="80" fill="rgba(255,255,255,0.05)" />
                    {/* Landing Spot */}
                    <Circle cx="220" cy="60" r="8" fill={Theme.colors.accent} opacity={0.3} />
                    <Circle cx="220" cy="60" r="4" fill={Theme.colors.accent} stroke="white" strokeWidth={1} />
                </Svg>
             </View>
          </View>

          {/* Metrics Section */}
          <View style={styles.metricsRow}>
             <Gauge percent={92} label="Timing" color={Theme.colors.secondary} size={90} />
             <Gauge percent={88} label="Control" color={Theme.colors.accent} size={90} />
             <Gauge percent={95} label="Connection" color="#A855F7" size={90} />
          </View>

          {/* Description */}
          <View style={styles.descriptionCard}>
             <ArenaText variant="body" style={styles.descText}>
                Full toss on off-stump at <ArenaText variant="bodyBold">138 km/h</ArenaText>. Tilak Varma lofts it over long-on with incredible timing.
             </ArenaText>
          </View>

          {/* Video Placeholder */}
          <View style={styles.videoPlaceholder}>
             <View style={styles.playIcon}>
                <Svg width={40} height={40} viewBox="0 0 24 24" fill="white">
                   <Path d="M8 5V19L19 12L8 5Z" />
                </Svg>
             </View>
             <ArenaText variant="caption" style={{ marginTop: 10, opacity: 0.6 }}>Watch Replay</ArenaText>
          </View>

          {/* Players Info */}
          <View style={styles.playersFooter}>
             <View style={styles.playerMini}>
                <Image source={{ uri: 'file:///Users/kalai/.gemini/antigravity/brain/e3e91fae-0c32-440f-847c-6603caaa43f0/player_hardik_pandya_1773697782096.png' }} style={styles.avatarMini} />
                <View>
                   <ArenaText variant="caption" style={{ opacity: 0.6 }}>Bowler</ArenaText>
                   <ArenaText variant="bodyBold">Hardik Pandya</ArenaText>
                </View>
             </View>
             <ArenaText variant="h3">vs</ArenaText>
             <View style={[styles.playerMini, { alignItems: 'flex-end' }]}>
                <Image source={{ uri: 'file:///Users/kalai/.gemini/antigravity/brain/e3e91fae-0c32-440f-847c-6603caaa43f0/player_tilak_varma_1773697813189.png' }} style={styles.avatarMini} />
                <View style={{ alignItems: 'flex-end' }}>
                   <ArenaText variant="caption" style={{ opacity: 0.6 }}>Batter</ArenaText>
                   <ArenaText variant="bodyBold">Tilak Varma</ArenaText>
                </View>
             </View>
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
  pitchCard: {
    backgroundColor: '#1c2431',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  pitchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  pitchPlot: {
     alignItems: 'center',
     justifyContent: 'center',
     height: 120,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    marginBottom: 20,
  },
  descriptionCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  descText: {
    lineHeight: 22,
    textAlign: 'center',
    opacity: 0.9,
  },
  videoPlaceholder: {
    height: 180,
    backgroundColor: '#0d1117',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    marginBottom: 30,
  },
  playIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playersFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  playerMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarMini: {
    width: 44,
    height: 44,
    borderRadius: 10,
  }
});
