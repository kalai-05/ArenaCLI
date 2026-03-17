import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, ViewStyle, StatusBar, Dimensions, Image } from 'react-native';
import Animated, { FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { AdvancedWagonWheel } from '../components/AdvancedWagonWheel';
import { TimelineChart } from '../components/TimelineChart';
import { LineLengthChart } from '../components/LineLengthChart';
import { Gauge } from '../components/Gauge';
import { RunRateCurve } from '../components/RunRateCurve';
import { WormChart } from '../components/WormChart';
import { WinProbabilityChart } from '../components/WinProbabilityChart';
import { Svg, Rect, Path, Circle, Defs, LinearGradient, Stop, G } from 'react-native-svg';
import { useLiveMatches, useScheduleWithResults, useMatchLineups, useLiveMatchTimeline } from '../hooks/useCricketData';
import { MatchCardData } from '../services/mappers';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  onStadiumPress?: () => void;
  onStatsPress?: () => void;
  onScorecardPress?: (matchId: string) => void;
  onPlayerPress?: (id: string) => void;
  onSearchPress?: () => void;
  onProfilePress?: () => void;
  onChartSwitch?: (tab: string) => void;
  onPlayViewPress?: (matchId: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ 
  onStadiumPress, 
  onStatsPress, 
  onScorecardPress,
  onPlayerPress,
  onSearchPress,
  onProfilePress,
  onPlayViewPress,
  onChartSwitch
}) => {
  const [activeTab, setActiveTab] = useState('Wagon Wheel');
  const [timelineTab, setTimelineTab] = useState('Past Overs');
  const scrollY = useSharedValue(0);

  // Fetch real data
  const { matches: liveMatches, loading: liveLoading } = useLiveMatches();
  const { data: allMatches, loading: allLoading } = useScheduleWithResults();

  // Use the first live match as the hero match, or the first scheduled one
  const heroMatch: MatchCardData | undefined = liveMatches[0] || (allMatches as any)?.[0];

  // Fetch lineups for the hero match if available
  const { playingXI } = useMatchLineups(heroMatch?.matchId || '');

  // Fetch live timeline for wagon wheel on home screen
  const { wagonWheel, pitchMap } = useLiveMatchTimeline(heroMatch?.matchId || '', heroMatch?.status === 'live');

  if (liveLoading && !heroMatch) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ArenaText variant="h3">LOADING ARENA...</ArenaText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header Navigation */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <LogoIcon />
            <ArenaText variant="h3" style={styles.headerTitle}>ARENA</ArenaText>
          </View>
        </View>

        <ScrollView 
          style={styles.content} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
          onScroll={(e) => { scrollY.value = e.nativeEvent.contentOffset.y; }}
          scrollEventThrottle={16}
        >
          {heroMatch ? (
            <TouchableOpacity 
              activeOpacity={0.9} 
              onPress={(_event: any) => {
                if (heroMatch && onPlayViewPress) {
                  onPlayViewPress(heroMatch.matchId);
                }
              }}
            >
              <Animated.View entering={FadeInUp.delay(200)} style={styles.matchCard}>
                <View style={styles.matchCardBody}>
                  <View style={styles.matchMeta}>
                    <ArenaText variant="caption" style={{ opacity: 0.5 }}>{heroMatch.tournamentName} • {heroMatch.roundName}</ArenaText>
                  </View>
                  
                  <View style={styles.scoreRow}>
                    <View style={styles.teamCol}>
                        <View style={styles.teamHeader}>
                          <Image source={{ uri: heroMatch.homeTeam.flagUrl }} style={styles.teamFlagMini} />
                          <ArenaText variant="caption" style={styles.teamCode}>{heroMatch.homeTeam.abbreviation}</ArenaText>
                        </View>
                        <ArenaText variant="h1" style={styles.scoreText}>{heroMatch.homeTeam.score || '0/0'}</ArenaText>
                        <ArenaText variant="caption" style={styles.oversText}>({heroMatch.homeTeam.overs || '0.0'})</ArenaText>
                        <View style={styles.recentDots}>
                          {['#22C55E', '#22C55E', '#ef4444'].map((c, i) => (
                            <View key={i} style={[styles.recentDot, { backgroundColor: c }]} />
                          ))}
                        </View>
                    </View>
    
                    <View style={styles.centerCol}>
                        {heroMatch.status === 'live' && (
                          <View style={styles.liveBadge}>
                            <ArenaText variant="caption" style={styles.liveText}>Live</ArenaText>
                          </View>
                        )}
                        {heroMatch.status === 'upcoming' && (
                          <ArenaText variant="caption" style={{ opacity: 0.5 }}>VS</ArenaText>
                        )}
                    </View>
    
                    <View style={[styles.teamCol, { alignItems: 'flex-end' }]}>
                        <View style={[styles.teamHeader, { flexDirection: 'row-reverse' }]}>
                          <Image source={{ uri: heroMatch.awayTeam.flagUrl }} style={styles.teamFlagMini} />
                          <ArenaText variant="caption" style={styles.teamCode}>{heroMatch.awayTeam.abbreviation}</ArenaText>
                        </View>
                        <ArenaText variant="h1" style={[styles.scoreText, { textAlign: 'right' }]}>{heroMatch.awayTeam.score || '0/0'}</ArenaText>
                        <ArenaText variant="caption" style={styles.oversText}>({heroMatch.awayTeam.overs || '0.0'})</ArenaText>
                        <View style={styles.recentDots}>
                          {['#22C55E', '#ef4444', '#22C55E'].map((c, i) => (
                            <View key={i} style={[styles.recentDot, { backgroundColor: c }]} />
                          ))}
                        </View>
                    </View>
                  </View>
                </View>
    
                <View style={styles.statusFooterTray}>
                    <ArenaText style={styles.statusFooterText}>{heroMatch.resultText || (heroMatch.status === 'upcoming' ? 'Match starts soon' : 'Fetching live updates...')}</ArenaText>
                </View>
              </Animated.View>
            </TouchableOpacity>
          ) : (
            <View style={[styles.matchCard, { justifyContent: 'center', alignItems: 'center', height: 180 }]}>
               <ArenaText style={{ opacity: 0.5 }}>No matches scheduled for today</ArenaText>
            </View>
          )}

          {/* Lateral scroll for other today's matches */}
          {allMatches && (allMatches as any).length > 1 && (
             <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 10, paddingLeft: 20 }}>
                {(allMatches as any).slice(1).map((m: MatchCardData, i: number) => (
                  <TouchableOpacity key={i} style={styles.sideMatchCard}>
                     <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Image source={{ uri: m.homeTeam.flagUrl }} style={{ width: 16, height: 12, borderRadius: 2 }} />
                        <ArenaText variant="caption">{m.homeTeam.abbreviation}</ArenaText>
                        <ArenaText variant="caption" style={{ opacity: 0.3 }}>vs</ArenaText>
                        <ArenaText variant="caption">{m.awayTeam.abbreviation}</ArenaText>
                        <Image source={{ uri: m.awayTeam.flagUrl }} style={{ width: 16, height: 12, borderRadius: 2 }} />
                     </View>
                  </TouchableOpacity>
                ))}
             </ScrollView>
          )}

          {/* God's Eye View Section */}
          <Animated.View entering={FadeInDown.delay(400).duration(800).springify()} style={styles.sectionHeader}>
            <ArenaText variant="accent" style={styles.godsEyeTitle}>God’s Eye View</ArenaText>
          </Animated.View>

          <View style={styles.weatherRow}>
             <WeatherChip icon="☀️" label={heroMatch?.temperature || '20°C'} />
             <WeatherChip icon="💧" label={`${heroMatch?.humidity || 63}%`} />
             <WeatherChip icon="💨" label={heroMatch?.windSpeed || '12 km/h'} />
          </View>

          {/* Chart Section with Tabs */}
          <View style={styles.chartSection}>
               <View style={styles.chartContainer}>
                  {activeTab === 'Wagon Wheel' && (
                    <View>
                      <View style={styles.shotLabelRow}>
                         <View style={styles.shotBadge}><ArenaText variant="caption">Off-Stump</ArenaText></View>
                         <View style={[styles.shotBadge, { borderColor: '#A855F7' }]}><ArenaText variant="caption">Slot</ArenaText></View>
                      </View>
                      <AdvancedWagonWheel shots={wagonWheel} />

                      {/* Distance Labels */}
                      <ArenaText style={[styles.distanceLabel, { top: '35%', left: '40%' }]}>76m</ArenaText>
                      <ArenaText style={[styles.distanceLabel, { top: '55%', right: '15%' }]}>73m</ArenaText>
                      <ArenaText style={[styles.distanceLabel, { bottom: '25%', left: '20%' }]}>78m</ArenaText>
                      <ArenaText style={[styles.distanceLabel, { bottom: '20%', right: '35%' }]}>78m</ArenaText>
                    </View>
                  )}
                  {activeTab === 'Line/Length' && (
                    <View>
                       <LineLengthChart points={pitchMap} />
                       <View style={styles.pitchMetaRow}>
                          <ArenaText variant="caption" style={{ opacity: 0.6 }}>Soil: <ArenaText variant="caption" style={{ color: 'white' }}>{heroMatch?.pitchSoil || 'Red'}</ArenaText></ArenaText>
                          <ArenaText variant="caption" style={{ opacity: 0.6 }}>Grass: <ArenaText variant="caption" style={{ color: 'white' }}>{heroMatch?.pitchGrass || '4mm'}</ArenaText></ArenaText>
                       </View>
                    </View>
                  )}
                  {activeTab === 'Playing XI' && (
                    <View style={styles.squadContainer}>
                       {playingXI.length > 0 ? (
                         playingXI.map((team, idx) => (
                           <View key={idx} style={styles.squadColumn}>
                              <View style={styles.squadHeader}>
                                 <ArenaText variant="bodyBold">{team.name}</ArenaText>
                              </View>
                              {team.players.slice(0, 11).map((p, i) => (
                                <TouchableOpacity key={i} style={styles.squadPlayer} onPress={() => onPlayerPress?.(p.id)}>
                                   <ArenaText variant="caption" style={{ opacity: 0.6, marginRight: 8 }}>{p.captain ? '🏆' : '🏏'}</ArenaText>
                                   <ArenaText variant="caption" numberOfLines={1}>{p.name}</ArenaText>
                                </TouchableOpacity>
                              ))}
                           </View>
                         ))
                       ) : (
                         <View style={{ flex: 1, alignItems: 'center', padding: 20 }}>
                            <ArenaText style={{ opacity: 0.5 }}>Lineups not announced yet</ArenaText>
                         </View>
                       )}
                    </View>
                  )}
               </View>
              
               <View style={styles.tabsRow}>
                  <TabItem label="Playing XI" active={activeTab === 'Playing XI'} onPress={() => setActiveTab('Playing XI')} />
                  <TabItem label="Wagon Wheel" active={activeTab === 'Wagon Wheel'} onPress={() => {
                    setActiveTab('Wagon Wheel');
                    if (onChartSwitch) onChartSwitch('Wagon Wheel');
                  }} />
                  <TabItem label="Line/Length" active={activeTab === 'Line/Length'} onPress={() => {
                    setActiveTab('Line/Length');
                    if (onChartSwitch) onChartSwitch('Line/Length');
                  }} />
               </View>

               <TouchableOpacity style={styles.stadiumBtn} onPress={onStadiumPress}>
                  <View style={styles.stadiumLeft}>
                     <ArenaText variant="caption">🏟️ {heroMatch?.venue || 'Stadium'}</ArenaText>
                  </View>
                  <ArenaText variant="caption" style={{ color: Theme.colors.secondary }}>Pitch Report</ArenaText>
               </TouchableOpacity>
            </View>

            {/* Timeline Card */}
            <View style={styles.timelineHeader}>
              <ArenaText variant="accent" style={{ fontSize: 18 }}>Timeline</ArenaText>
              <View style={styles.miniTabs}>
                <TouchableOpacity onPress={() => setTimelineTab('Past Overs')} style={[styles.miniTab, timelineTab === 'Past Overs' && styles.miniTabActive]}>
                   <ArenaText style={[styles.miniTabText, timelineTab === 'Past Overs' && styles.miniTabTextActive]}>Past Overs</ArenaText>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setTimelineTab('Worm')} style={[styles.miniTab, timelineTab === 'Worm' && styles.miniTabActive]}>
                   <ArenaText style={[styles.miniTabText, timelineTab === 'Worm' && styles.miniTabTextActive]}>Worm</ArenaText>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setTimelineTab('Winziz')} style={[styles.miniTab, timelineTab === 'Winziz' && styles.miniTabActive]}>
                   <ArenaText style={[styles.miniTabText, timelineTab === 'Winziz' && styles.miniTabTextActive]}>Winziz</ArenaText>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.timelineCard}>
               {timelineTab === 'Past Overs' && (
                 <View>
                   <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                      <ArenaText variant="caption">Over: <ArenaText variant="bodyBold">16.5</ArenaText>/20</ArenaText>
                   </View>
                   <TimelineChart />
                 </View>
               )}
               {timelineTab === 'Worm' && <WormChart />}
               {timelineTab === 'Winziz' && <WinProbabilityChart />}
            </View>

            {/* Player Section */}
            <View style={styles.playersList}>
              <PlayerCard 
                name="Marco Jansen" 
                role="Left Hand Fast" 
                avatar="https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322699.png"
                country="South Africa"
                flag="🇿🇦"
                onPress={() => onPlayerPress?.('p1')}
                metrics={[
                  { label: 'Economy', value: '12.5', xValue: '10.67' },
                  { label: 'Wickets', value: '0', xValue: '1.27' },
                  { label: 'Balls Per Boundary', value: '3', xValue: '5.25' }
                ]}
              />
              <PlayerCard 
                name="Hardik Pandya" 
                role="Batting All-Rounder" 
                avatar="https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322646.png"
                country="India"
                flag="🇮🇳"
                onPress={() => onPlayerPress?.('p2')}
                metrics={[
                  { label: 'Average', value: '28.6', xValue: '22.95' },
                  { label: 'Balls Per Boundary', value: '2', xValue: '3.21' },
                  { label: 'Strike Rate', value: '252', xValue: '189' }
                ]}
              />
            </View>

            <TouchableOpacity 
              style={styles.viewScorecard} 
              onPress={() => { if (heroMatch) onScorecardPress?.(heroMatch.matchId); }}
            >
               <ArenaText variant="caption" style={styles.linkText}>See Full Scorecard</ArenaText>
            </TouchableOpacity>
        </ScrollView>

        {/* Bottom Curved Nav */}
        <View style={styles.bottomNavContainer}>
          <Svg width={width} height={100} viewBox={`0 0 ${width} 100`} style={styles.navSvg}>
            <Path 
              d={`M0 20 
                 C 20 20, 0 20, 20 20
                 L${width * 0.38} 20 
                 C${width * 0.44} 20, ${width * 0.42} 0, ${width * 0.5} 0 
                 C${width * 0.58} 0, ${width * 0.56} 20, ${width * 0.62} 20 
                 L${width - 20} 20
                 C${width} 20, ${width} 20, ${width} 20
                 L${width} 100 L0 100 Z`}
              fill="#111827"
            />
          </Svg>
          
          <TouchableOpacity 
        style={styles.centerFab} 
        onPress={() => { onPlayViewPress?.(heroMatch?.matchId || ''); }}
      >
       <View style={styles.fabOuterRing}>
               <LogoIcon size={30} />
             </View>
          </TouchableOpacity>

          <View style={styles.navIconsRow}>
            <NavButton icon="home" active onPress={() => {}} />
            <NavButton icon="search" onPress={onSearchPress} />
            <View style={{ width: 60 }} />
            <NavButton icon="stats" onPress={() => heroMatch && onScorecardPress?.(heroMatch.matchId)} />
            <NavButton icon="user" onPress={onProfilePress} />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const LogoIcon = ({ size = 24 }) => (
  <View style={[styles.logoBox, { width: size + 10, height: size + 10 }]}>
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
       {/* Top-Left Square (Grey) */}
       <Rect x="10" y="10" width="55" height="55" rx="4" fill="#D1D5DB" />
       {/* Bottom-Right Square (Cyan) */}
       <Rect x="35" y="35" width="55" height="55" rx="4" fill="#00E5FF" />
       {/* Overlap area - Black Square */}
       <Rect x="35" y="35" width="30" height="30" fill="#000000" />
       {/* Purple line on the left of overlap */}
       <Rect x="37" y="38" width="4" height="24" rx="2" fill="#A855F7" />
    </Svg>
  </View>
);

const WeatherChip = ({ icon, label }: { icon: string, label: string }) => (
  <View style={styles.weatherChip}>
     <ArenaText style={{ fontSize: 16, marginRight: 6 }}>{icon}</ArenaText>
     <ArenaText variant="caption" style={{ color: 'white' }}>{label}</ArenaText>
  </View>
);

const TabItem = ({ label, active, onPress }: { label: string, active: boolean, onPress: () => void }) => (
  <TouchableOpacity 
    style={[styles.tabItem, active && styles.tabItemActive]} 
    onPress={onPress}
  >
    <ArenaText variant="caption" style={[styles.tabText, active && styles.tabTextActive]}>{label}</ArenaText>
  </TouchableOpacity>
);

const PlayerCard = ({ name, role, avatar, country, flag, metrics, onPress }: { name: string, role: string, avatar: string, country: string, flag: string, metrics: Array<{label: string, value: string, xValue: string}>, onPress?: () => void }) => (
  <Animated.View entering={FadeInDown.delay(400)}>
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.playerCard}>
      <View style={styles.playerRow}>
         <Image source={{ uri: avatar }} style={styles.playerAvatar} />
         <View style={styles.playerHeaderInfo}>
            <ArenaText variant="h2" style={styles.playerName}>{name}</ArenaText>
            <ArenaText variant="caption" style={{ opacity: 0.7 }}>{role}</ArenaText>
         </View>
         <ArenaText style={{ fontSize: 24 }}>{flag}</ArenaText>
      </View>
      
      <View style={styles.playerMetricsGrid}>
         <View style={styles.metricRow}>
            {metrics.map((m, i) => (
              <MetricBox key={i} label={m.label} value={m.value} />
            ))}
         </View>
         <View style={styles.metricRow}>
             {metrics.map((m, i) => (
              <MetricBox key={i} label={'x' + m.label} value={m.xValue} />
            ))}
         </View>
      </View>

      <View style={styles.seeMetricsBtn}>
         <ArenaText variant="caption" style={{ color: Theme.colors.secondary }}>See Arena Metrics</ArenaText>
      </View>
    </TouchableOpacity>
  </Animated.View>
);

const MetricBox = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.metricBox}>
     <ArenaText variant="caption" style={styles.metricLabel}>{label}</ArenaText>
     <ArenaText variant="bodyBold" style={styles.metricValue}>{value}</ArenaText>
  </View>
);

const NavButton = ({ icon, active, onPress }: { icon: string, active?: boolean, onPress?: () => void }) => {
  const color = active ? Theme.colors.secondary : 'white';
  
  return (
    <TouchableOpacity style={styles.navBtn} onPress={onPress}>
       <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
          {icon === 'home' && (
             <G transform="translate(2, 2)">
                <Path d="M2 8L10 2L18 8V18H2V8Z" stroke={color} strokeWidth="2.5" />
                <Rect x="6" y="14" width="8" height="2.5" fill={color} />
             </G>
          )}
          {icon === 'search' && (
             <G transform="translate(1, 1)">
                <Circle cx="10" cy="10" r="7" stroke={color} strokeWidth="3" />
                <Path d="M15 15L21 21" stroke={color} strokeWidth="3" strokeLinecap="round" />
             </G>
          )}
          {icon === 'stats' && (
             <G transform="translate(2, 2)">
                <Rect x="2" y="12" width="3" height="6" fill={color} />
                <Rect x="7" y="8" width="3" height="10" fill={color} />
                <Rect x="12" y="10" width="3" height="8" fill={color} />
                <Path d="M2 10L7 6L12 8L18 2" stroke={color} strokeWidth="2" fill="none" />
                <Circle cx="2" cy="10" r="1.5" fill={color} />
                <Circle cx="7" cy="6" r="1.5" fill={color} />
                <Circle cx="12" cy="8" r="1.5" fill={color} />
                <Circle cx="18" cy="2" r="1.5" fill={color} />
             </G>
          )}
          {icon === 'user' && (
             <G transform="translate(2, 2)">
                <Circle cx="10" cy="6" r="4.5" fill={color} />
                <Path d="M2 18.5C2 15.5 5.5 13.5 10 13.5C14.5 13.5 18 15.5 18 18.5V19H2V18.5Z" fill={color} />
             </G>
          )}
       </Svg>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    letterSpacing: 1,
    fontFamily: 'Manrope_400Regular',
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.md,
  },
  matchCard: {
    backgroundColor: Theme.colors.surfaceLight,
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  sideMatchCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  matchCardBody: {
    padding: Theme.spacing.md,
  },
  matchMeta: {
    alignItems: 'center',
    marginBottom: 12,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamCol: {
    flex: 1,
    gap: 4,
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  teamFlagMini: {
    width: 24,
    height: 16,
    borderRadius: 2,
  },
  teamCode: {
    fontWeight: '700',
    opacity: 0.8,
  },
  oversText: {
    fontSize: 12,
    opacity: 0.5,
  },
  centerCol: {
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  liveBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  liveText: {
    color: '#ef4444',
    fontWeight: 'bold',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  statusFooterTray: {
    backgroundColor: '#0d1117',
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: '#38BDF8',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  statusFooterText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '500',
    opacity: 0.9,
  },
  scoreText: {
     fontSize: 32,
     fontFamily: 'Barlow_700Bold',
  },
  godsEyeTitle: {
     fontSize: 24,
     textTransform: 'none',
     color: Theme.colors.secondary,
  },
  pitchMetaRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 10,
  },
  chartContainer: {
    width: '100%',
    position: 'relative',
    marginTop: 20,
  },
  shotLabelRow: {
    flexDirection: 'row',
    gap: 8,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 10,
  },
  shotBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#52b4f5',
    backgroundColor: 'rgba(82, 180, 245, 0.1)',
  },
  distanceLabel: {
    position: 'absolute',
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    opacity: 0.8,
  },
  stadiumLeft: {
    flex: 1,
  },
  sectionHeader: {
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.md,
  },
  weatherRow: {
    flexDirection: 'row',
    gap: 10,
  },
  weatherChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  chartSection: {
    alignItems: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    padding: 4,
    marginTop: 10,
    gap: 4,
  },
  tabItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
  },
  tabItemActive: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  tabText: {
    color: Theme.colors.textMuted,
  },
  tabTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  stadiumBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  timelineCard: {
    backgroundColor: '#1c2431',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  timelineHeader: {
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  miniTabs: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 2,
    gap: 4,
  },
  miniTab: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  miniTabActive: {
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  miniTabText: {
    fontSize: 10,
    color: Theme.colors.textMuted,
  },
  miniTabTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  playersList: {
    gap: 20,
    marginTop: 10,
  },
  playerCard: {
    backgroundColor: Theme.colors.surface,
    borderRadius: 16,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  playerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  playerHeaderInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 20,
    lineHeight: 24,
  },
  playerMetricsGrid: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    gap: 12,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricBox: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  metricLabel: {
    fontSize: 9,
    opacity: 0.6,
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 14,
    textAlign: 'center',
  },
  seeMetricsBtn: {
    marginTop: 16,
    paddingTop: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  viewScorecard: {
    alignItems: 'center',
    marginVertical: 20,
  },
  linkText: {
    color: Theme.colors.secondary,
    textDecorationLine: 'underline',
  },
  squadContainer: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    padding: 16,
    gap: 16,
    minHeight: 250,
  },
  squadColumn: {
    flex: 1,
    gap: 12,
  },
  squadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    paddingBottom: 8,
    marginBottom: 4,
  },
  squadPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  navSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  bottomNavContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 90,
  },
  navIconsRow: {
    position: 'absolute',
    top: 35,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  navBtn: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerFab: {
    position: 'absolute',
    top: -15,
    alignSelf: 'center',
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#000',
    borderWidth: 1.5,
    borderColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  fabOuterRing: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recentDots: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  recentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
