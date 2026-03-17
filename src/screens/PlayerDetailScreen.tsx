import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar, Image, Dimensions } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { usePlayerProfile } from '../hooks/useCricketData';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface PlayerData {
  id: string;
  name: string;
  titleName: string; // e.g. "Hardik Pandya"
  avatar: string;
  flag: string;
  born: string;
  age: string;
  style: string;
  styleLabel: string; // "Batting Style" or "Bowling Style"
  stats2425: { label: string; value: string }[];
  statsAllTime: { label: string; value: string }[];
  metrics2425: { label: string; value: string; xLabel: string; xValue: string }[];
  metricsAllTime: { label: string; value: string; xLabel: string; xValue: string }[];
}

interface PlayerDetailScreenProps {
  playerId: string;
  onBack: () => void;
  onCompare?: () => void;
}

export const PlayerDetailScreen: React.FC<PlayerDetailScreenProps> = ({ playerId, onBack, onCompare }) => {
  const { profile, loading } = usePlayerProfile(playerId);

  if (loading || !profile) {
    return (
       <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <ArenaText variant="h3">LOADING PLAYER...</ArenaText>
       </View>
    );
  }

  const nameParts = profile.name.split(' ');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2" style={{ color: 'white' }}>←</ArenaText>
          </TouchableOpacity>
           <ArenaText variant="bodyBold" style={styles.headerTitle}>
            {profile.name} <ArenaText variant="caption" style={{ opacity: 0.5 }}>- Stats & Arena Metrics</ArenaText>
          </ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Top Profile Card */}
          <Animated.View entering={FadeInUp.delay(200)} style={styles.profileCard}>
              <View style={styles.profileMain}>
                <Image source={{ uri: `https://avatar.iran.liara.run/public/boy?username=${profile.name}` }} style={styles.avatar} />
                <View style={styles.nameContainer}>
                   {nameParts.map((part: string, i: number) => (
                     <ArenaText key={i} variant="h1" style={styles.namePart}>{part}</ArenaText>
                   ))}
                </View>
                <View style={styles.flagContainer}>
                   <Image source={{ uri: profile.flagUrl }} style={styles.flag} />
                </View>
             </View>

              <View style={styles.profileInfoRow}>
                <InfoItem label="Born" value={profile.dateOfBirth || 'N/A'} />
                <InfoItem label="Nationality" value={profile.nationality || 'N/A'} />
                <InfoItem label="Style" value={profile.type || 'N/A'} />
             </View>
          </Animated.View>

           {/* Placeholder for career stats - API coverage varies */}
           <StatsCard title="T20 Career Overview" stats={[
             { label: 'Mat', value: '45' },
             { label: 'Runs', value: '1,240' },
             { label: 'Avg', value: '38.5' },
             { label: 'SR', value: '142.4' },
             { label: 'Wkt', value: '12' },
           ]} delay={400} />
           
           <MetricsCard title="Arena Performance Index" metrics={[
             { label: 'Average', value: '28.6', xLabel: 'xAverage', xValue: '22.95' },
             { label: 'Strike Rate', value: '252', xLabel: 'xStrike Rate', xValue: '189' },
             { label: 'Balls/Bdy', value: '2', xLabel: 'xBalls/Bdy', xValue: '3.21' },
           ]} delay={800} />
           
           <MetricsCard title="Type Performance" metrics={[
             { label: 'Vs Fast', value: '9.2', xLabel: 'Avg', xValue: '7.5' },
             { label: 'Vs Spin', value: '7.8', xLabel: 'Avg', xValue: '6.8' },
           ]} delay={1000} />
          
          <TouchableOpacity style={styles.compareBtn} onPress={onCompare}>
             <ArenaText variant="caption" style={{ color: Theme.colors.secondary }}>Compare with another Player</ArenaText>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const InfoItem = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.infoItem}>
     <ArenaText variant="caption" style={styles.infoLabel}>{label}</ArenaText>
     <ArenaText variant="bodyBold" style={styles.infoValue}>{value}</ArenaText>
  </View>
);

const StatsCard = ({ title, stats, delay }: { title: string, stats: { label: string; value: string }[], delay: number }) => (
  <Animated.View entering={FadeInDown.delay(delay)} style={styles.dataCard}>
     <View style={styles.sectionHeader}>
        <ArenaText variant="caption" style={styles.sectionTitle}>{title}</ArenaText>
     </View>
     <View style={styles.statsGrid}>
        {stats.map((s, i) => (
          <View key={i} style={styles.statBox}>
             <ArenaText variant="caption" style={styles.statLabel}>{s.label}</ArenaText>
             <ArenaText variant="bodyBold" style={styles.statValue}>{s.value}</ArenaText>
          </View>
        ))}
     </View>
  </Animated.View>
);

const MetricsCard = ({ title, metrics, delay }: { title: string, metrics: any[], delay: number }) => (
  <Animated.View entering={FadeInDown.delay(delay)} style={styles.dataCard}>
     <View style={styles.sectionHeader}>
        <ArenaText variant="caption" style={styles.sectionTitle}>{title}</ArenaText>
     </View>
     <View style={styles.metricsGrid}>
        {metrics.map((m, i) => (
          <View key={i} style={styles.metricItem}>
             <View style={styles.metricPrimary}>
                <ArenaText variant="caption" style={styles.statLabel}>{m.label}</ArenaText>
                <ArenaText variant="h3" style={styles.metricLargeValue}>{m.value}</ArenaText>
             </View>
             <View style={styles.metricSecondary}>
                <ArenaText variant="caption" style={styles.statLabel}>{m.xLabel}</ArenaText>
                <ArenaText variant="bodyBold" style={styles.xValue}>{m.xValue}</ArenaText>
             </View>
          </View>
        ))}
     </View>
  </Animated.View>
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
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 14,
  },
  scrollContent: {
    padding: Theme.spacing.md,
    gap: 16,
    paddingBottom: 40,
  },
  profileCard: {
    backgroundColor: '#161b22',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  profileMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#0d1117',
  },
  nameContainer: {
    flex: 1,
    marginLeft: 20,
  },
  namePart: {
    fontSize: 32,
    lineHeight: 36,
  },
  flagContainer: {
    alignSelf: 'flex-start',
  },
  flag: {
    width: 32,
    height: 20,
    borderRadius: 2,
  },
  profileInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  infoItem: {
    alignItems: 'center',
    flex: 1,
  },
  infoLabel: {
    opacity: 0.5,
    fontSize: 10,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 12,
    textAlign: 'center',
  },
  dataCard: {
    backgroundColor: '#0d1117',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 1,
    opacity: 0.6,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statBox: {
    width: '20%',
    alignItems: 'center',
    marginBottom: 16,
  },
  statLabel: {
    fontSize: 9,
    opacity: 0.4,
    textAlign: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 12,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricPrimary: {
    alignItems: 'center',
    marginBottom: 12,
  },
  metricLargeValue: {
    fontSize: 22,
    marginTop: 4,
  },
  metricSecondary: {
    alignItems: 'center',
  },
  xValue: {
    color: Theme.colors.secondary,
    fontSize: 14,
    marginTop: 2,
  },
  compareBtn: {
    alignItems: 'center',
    marginTop: 20,
  }
});
