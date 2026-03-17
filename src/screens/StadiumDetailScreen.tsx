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
          <View style={styles.heroImagePlaceholder} />
          
          <ArenaText variant="h1" style={styles.title}>Narendra Modi Stadium</ArenaText>
          
          <View style={styles.section}>
             <ArenaText variant="accent" style={styles.sectionTitle}>ABOUT</ArenaText>
             <ArenaText variant="body" style={styles.description}>
               The Narendra Modi Stadium is the largest stadium in the world, featuring a massive seating capacity of 132,000 spectators. Completely rebuilt in 2020 at a cost of ₹800 crore, this state-of-the-art venue serves as a premier hub for international cricket, hosting marquee events like the IPL and the 2023 ICC World Cup final.
             </ArenaText>
          </View>

          <View style={styles.section}>
             <ArenaText variant="accent" style={styles.sectionTitle}>PITCH REPORT</ArenaText>
             <ArenaText variant="body" style={styles.description}>
               The huge Narendra Modi Stadium has typically assisted high-scoring affairs with batters getting plenty of joy in the conditions. It will also offer help to the pacers before slowing down to give spinners a chance. Dew is expected to play a factor as well.
             </ArenaText>
          </View>

          <View style={styles.statsGrid}>
             <VenueStat label="Capacity" value="132,000" />
             <VenueStat label="Established" value="1982 (Rebuilt 2020)" />
             <VenueStat label="Ends" value="Adani Exhibition End" />
             <VenueStat label="Home Team" value="Gujarat Titans" />
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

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
  heroImagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#32344e',
    borderRadius: 24,
    marginBottom: 24,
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 16,
    gap: 4,
  }
});
