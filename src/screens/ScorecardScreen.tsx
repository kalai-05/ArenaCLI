import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Image } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';
import { useMatchSummary } from '../hooks/useCricketData';

interface BattingData {
  name: string;
  out: string;
  r: string;
  b: string;
  m: string;
  f: string;
  s: string;
  sr: string;
  highlight?: boolean;
}

interface BowlingData {
  name: string;
  o: string;
  m: string;
  r: string;
  w: string;
  dot: string;
  f: string;
  s: string;
  wd: string;
  nb: string;
  highlight?: boolean;
}

export const ScorecardScreen: React.FC<{ matchId: string, onBack: () => void, onPlayerPress?: (name: string) => void }> = ({ matchId, onBack, onPlayerPress }) => {
  const [activeInnings, setActiveInnings] = useState(1);
  const { matchCard, scorecard, loading } = useMatchSummary(matchId);

  if (loading) {
    return (
       <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <ArenaText variant="h3">LOADING SCORECARD...</ArenaText>
       </View>
    );
  }

  // Use mapped data from hook
  const inningData = scorecard[activeInnings - 1] || scorecard[0];

  if (!inningData) {
    return (
       <View style={styles.container}>
          <SafeAreaView style={{ flex: 1 }}>
             <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backBtn}>
                   <ArenaText variant="h2" style={{ color: 'white' }}>←</ArenaText>
                </TouchableOpacity>
                <ArenaText variant="bodyBold">Scorecard Unavailable</ArenaText>
             </View>
             <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ArenaText style={{ opacity: 0.5 }}>Scorecard data is not yet available for this match.</ArenaText>
             </View>
          </SafeAreaView>
       </View>
    );
  }

  const { battingTeamName, battingTeamFlag, batsmen, bowlers, fallOfWickets, totals } = inningData;
  const teamName = battingTeamName;
  const teamFlag = battingTeamFlag;
  const oversInfo = `(${totals.runs}/${totals.wickets} in ${totals.overs} ovs)`;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2" style={{ color: 'white' }}>←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="bodyBold" style={styles.headerTitle}>{matchCard?.tournamentName} • {matchCard?.homeTeam.abbreviation} vs {matchCard?.awayTeam.abbreviation}</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.pillTabsContainer}>
          <TouchableOpacity 
            style={[styles.pillTab, activeInnings === 1 && styles.activePillTabFirst]} 
            onPress={() => setActiveInnings(1)}
          >
              <ArenaText variant="caption" style={[styles.tabText, activeInnings === 1 && styles.activeTabText]}>First Innings</ArenaText>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.pillTab, activeInnings === 2 && styles.activePillTabSecond]} 
            onPress={() => setActiveInnings(2)}
          >
              <ArenaText variant="caption" style={[styles.tabText, activeInnings === 2 && styles.activeTabText]}>Second Innings</ArenaText>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          <View style={styles.scorecardCard}>
             <View style={styles.teamHeaderRow}>
                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                   <Image source={{ uri: teamFlag }} style={styles.headerFlag} />
                   <ArenaText variant="bodyBold" style={{ fontSize: 18 }}>{teamName}</ArenaText>
                   <ArenaText variant="caption" style={{ opacity: 0.5 }}> {oversInfo}</ArenaText>
                </View>
                {activeInnings === 2 && (
                   <View style={styles.targetPill}>
                      <ArenaText variant="caption" style={styles.targetText}>Target: 232</ArenaText>
                   </View>
                )}
             </View>

             <View style={styles.tableSection}>
                <View style={styles.categoryHeader}>
                   <ArenaText variant="caption" style={styles.categoryTitle}>Batting</ArenaText>
                   <View style={styles.battingLabels}>
                      {['R', 'B', 'M', '4s', '6s', 'SR'].map(l => (
                        <ArenaText key={l} variant="caption" style={styles.labelCell}>{l}</ArenaText>
                      ))}
                   </View>
                </View>

                {batsmen.map((player: any, idx: number) => (
                  <BattingRow 
                    key={idx}
                    name={player.name} 
                    outType={player.dismissal} 
                    r={player.runs.toString()} 
                    b={player.balls.toString()} 
                    m="-" 
                    f={player.fours.toString()} 
                    s={player.sixes.toString()} 
                    sr={player.strikeRate.toFixed(1)} 
                    highlight={false} 
                    onPress={() => onPlayerPress?.(player.name)}
                  />
                ))}

                <View style={styles.extrasRow}>
                   <ArenaText variant="body" style={{ opacity: 0.6 }}>Extras</ArenaText>
                   <ArenaText variant="body" style={{ opacity: 0.6 }}>(lb 3, w 6)</ArenaText>
                   <ArenaText variant="bodyBold">9</ArenaText>
                </View>

                <View style={styles.totalRow}>
                   <ArenaText variant="h3">Total</ArenaText>
                   <ArenaText variant="body" style={{ opacity: 0.6 }}>{totals.overs} Ov (RR: {totals.runRate})</ArenaText>
                   <ArenaText variant="h3">{totals.runs}/{totals.wickets}</ArenaText>
                </View>
             </View>

             <View style={styles.tableSection}>
                <View style={styles.categoryHeader}>
                   <ArenaText variant="caption" style={styles.categoryTitle}>Bowling</ArenaText>
                   <View style={styles.bowlingLabels}>
                      {['O', 'M', 'R', 'W', '0s', '4s', '6s', 'WD', 'NB'].map(l => (
                        <ArenaText key={l} variant="caption" style={styles.labelCellNarrow}>{l}</ArenaText>
                      ))}
                   </View>
                </View>

                {bowlers.map((bowler: any, idx: number) => (
                   <BowlingRow 
                    key={idx}
                    name={bowler.name} 
                    o={bowler.overs.toString()} 
                    m={bowler.maidens.toString()} 
                    r={bowler.runs.toString()} 
                    w={bowler.wickets.toString()} 
                    dot={bowler.dots.toString()} 
                    f="-" 
                    s="-" 
                    wd="-" 
                    nb="-" 
                    highlight={false} 
                    onPress={() => onPlayerPress?.(bowler.name)}
                   />
                ))}
             </View>

             <View style={styles.wicketsSection}>
                <ArenaText variant="caption" style={styles.categoryTitle}>Fall of wickets</ArenaText>
                 {fallOfWickets.map((fow: any, i: number) => (
                   <WicketRow key={i} num={fow.num} score={fow.score} name={fow.name} ov={fow.ov} />
                 ))}
             </View>

             <View style={styles.didNotBatSection}>
                <ArenaText variant="caption" style={styles.categoryTitle}>Did not bat</ArenaText>
                {activeInnings === 1 ? (
                  <ArenaText variant="body" style={styles.dnbText}>Washington Sundar, Varun Chakravarthy, Arshdeep Singh, Jasprit Bumrah</ArenaText>
                ) : (
                  <ArenaText variant="body" style={styles.dnbText}>Ottneil Baartman</ArenaText>
                )}
             </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const BattingRow = ({ name, outType, r, b, m, f, s, sr, highlight, onPress }: any) => (
  <View style={styles.row}>
     <TouchableOpacity onPress={onPress} style={{ flex: 1.5 }}>
        <ArenaText variant="body" style={[styles.playerNameText, highlight && { color: Theme.colors.secondary, fontWeight: '700' }]}>{name}</ArenaText>
     </TouchableOpacity>
     <ArenaText variant="caption" style={styles.outType}>{outType}</ArenaText>
     <View style={styles.battingValues}>
        <ArenaText variant="bodyBold" style={styles.valCell}>{r}</ArenaText>
        <ArenaText variant="caption" style={styles.valCell}>{b}</ArenaText>
        <ArenaText variant="caption" style={styles.valCell}>{m}</ArenaText>
        <ArenaText variant="caption" style={styles.valCell}>{f}</ArenaText>
        <ArenaText variant="caption" style={styles.valCell}>{s}</ArenaText>
        <ArenaText variant="caption" style={styles.valCell}>{sr}</ArenaText>
     </View>
  </View>
);

const BowlingRow = ({ name, o, m, r, w, dot, f, s, wd, nb, highlight, onPress }: any) => (
  <View style={styles.row}>
     <TouchableOpacity onPress={onPress} style={{ flex: 1.2 }}>
        <ArenaText variant="bodyBold" style={[styles.bowlerNameText, highlight && { color: '#A855F7' }]}>{name}</ArenaText>
     </TouchableOpacity>
     <View style={styles.bowlingValues}>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{o}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{m}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{r}</ArenaText>
        <ArenaText variant="bodyBold" style={styles.valCellNarrow}>{w}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{dot}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{f}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{s}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{wd}</ArenaText>
        <ArenaText variant="caption" style={styles.valCellNarrow}>{nb}</ArenaText>
     </View>
  </View>
);

const WicketRow = ({ num, score, name, ov }: any) => (
  <View style={styles.wicketRow}>
     <ArenaText variant="bodyBold" style={{ width: 55 }}>{num}-{score}</ArenaText>
     <ArenaText variant="caption" style={{ flex: 1, opacity: 0.8 }}>{name}</ArenaText>
     <ArenaText variant="caption" style={{ opacity: 0.5 }}>({ov} ov)</ArenaText>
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
    padding: Theme.spacing.md,
  },
  backBtn: {
    padding: 8,
    marginRight: 4,
  },
  headerTitle: {
    fontSize: 14,
    flex: 1,
  },
  pillTabsContainer: {
    flexDirection: 'row',
    padding: 2,
    backgroundColor: '#1c2431',
    borderRadius: 8,
    marginHorizontal: Theme.spacing.md,
    marginBottom: 24,
  },
  pillTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  activePillTabFirst: {
    backgroundColor: '#3b3484', // Purple-blue for first innings
  },
  activePillTabSecond: {
    backgroundColor: '#3b3484', // Consistency
  },
  tabText: {
    opacity: 0.6,
    color: 'white',
    fontSize: 12,
  },
  activeTabText: {
    opacity: 1,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.md,
  },
  scorecardCard: {
    backgroundColor: 'transparent',
  },
  teamHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  headerFlag: {
    width: 24,
    height: 16,
    borderRadius: 2,
  },
  tableSection: {
    marginBottom: 32,
    backgroundColor: '#0d1117',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    marginBottom: 8,
  },
  categoryTitle: {
    opacity: 0.5,
    fontSize: 11,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  battingLabels: { flex: 2.3, flexDirection: 'row', justifyContent: 'flex-end' },
  bowlingLabels: { flex: 3.5, flexDirection: 'row', justifyContent: 'flex-end' },
  labelCell: { width: '15%', textAlign: 'center', opacity: 0.4, fontSize: 10, fontWeight: '700' },
  labelCellNarrow: { width: '10%', textAlign: 'center', opacity: 0.4, fontSize: 10, fontWeight: '700' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.03)',
  },
  playerNameText: {
    fontSize: 13,
  },
  bowlerNameText: {
    fontSize: 13,
  },
  outType: {
    flex: 1,
    fontSize: 10,
    opacity: 0.4,
    textAlign: 'center',
  },
  battingValues: { flex: 2.3, flexDirection: 'row', justifyContent: 'flex-end' },
  bowlingValues: { flex: 3.5, flexDirection: 'row', justifyContent: 'flex-end' },
  valCell: { width: '15%', textAlign: 'center', fontSize: 13 },
  valCellNarrow: { width: '10%', textAlign: 'center', fontSize: 12 },
  extrasRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    marginTop: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  wicketsSection: {
    marginBottom: 32,
    backgroundColor: '#0d1117',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  wicketRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.03)',
  },
  didNotBatSection: {
    marginBottom: 32,
    backgroundColor: '#0d1117',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  dnbText: {
    fontSize: 13,
    lineHeight: 20,
    opacity: 0.6,
  },
  targetPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  targetText: {
    color: '#38BDF8',
    fontWeight: 'bold',
    fontSize: 10,
  }
});
