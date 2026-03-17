import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Image } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';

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

export const ScorecardScreen: React.FC<{ onBack: () => void, onPlayerPress?: (name: string) => void }> = ({ onBack, onPlayerPress }) => {
  const [activeInnings, setActiveInnings] = useState(1);

  const indiaBatting: BattingData[] = [
    { name: 'Sanju Samson', out: 'bowled', r: '73', b: '42', m: '73', f: '10', s: '1', sr: '173' },
    { name: 'Abhishek Sharma', out: 'caught', r: '5', b: '7', m: '14', f: '0', s: '0', sr: '71' },
    { name: 'Jitesh Sharma', out: 'run out', r: '0', b: '0', m: '1', f: '0', s: '0', sr: '0' },
    { name: 'Suryakumar Yadav', out: 'caught', r: '10', b: '3', m: '5', f: '1', s: '1', sr: '333' },
    { name: 'Shivam Dube', out: 'caught', r: '10', b: '3', m: '5', f: '1', s: '1', sr: '333' },
    { name: 'Hardik Pandya', out: 'not out', r: '63', b: '25', m: '38', f: '5', s: '5', sr: '252', highlight: true },
    { name: 'Tilak Varma', out: 'not out', r: '73', b: '42', m: '73', f: '10', s: '1', sr: '161', highlight: true },
  ];

  const saBatting: BattingData[] = [
    { name: 'Quinton de Kock', out: 'bowled', r: '65', b: '35', m: '54', f: '9', s: '3', sr: '185' },
    { name: 'Reeza Hendricks', out: 'caught', r: '13', b: '12', m: '34', f: '1', s: '0', sr: '108' },
    { name: 'Dewald Brevis', out: 'run out', r: '31', b: '17', m: '25', f: '3', s: '2', sr: '182' },
    { name: 'David Miller', out: 'caught', r: '18', b: '14', m: '24', f: '2', s: '0', sr: '128' },
    { name: 'Aiden Markram', out: 'caught', r: '6', b: '4', m: '6', f: '1', s: '0', sr: '150' },
    { name: 'Donovan Ferreira', out: 'not out', r: '0', b: '1', m: '1', f: '0', s: '0', sr: '0' },
    { name: 'George Linde', out: 'not out', r: '16', b: '8', m: '14', f: '0', s: '2', sr: '200' },
    { name: 'Marco Jansen', out: 'not out', r: '14', b: '5', m: '9', f: '0', s: '2', sr: '280' },
    { name: 'Corbin Bosch', out: 'not out', r: '17', b: '15', m: '22', f: '1', s: '1', sr: '113' },
    { name: 'Lungi Ngidi', out: 'not out', r: '7', b: '9', m: '16', f: '1', s: '0', sr: '77' },
  ];

  const saBowling: BowlingData[] = [
    { name: 'Lungi Ngidi', o: '4', m: '0', r: '29', w: '0', dot: '10', f: '4', s: '0', wd: '1', nb: '0' },
    { name: 'Marco Jansen', o: '4', m: '0', r: '50', w: '0', dot: '4', f: '7', s: '1', wd: '0', nb: '0', highlight: true },
    { name: 'Ottneil Baartman', o: '3', m: '0', r: '39', w: '1', dot: '6', f: '6', s: '1', wd: '3', nb: '0' },
    { name: 'Corbin Bosch', o: '3', m: '0', r: '44', w: '2', dot: '7', f: '4', s: '4', wd: '1', nb: '0' },
    { name: 'Donovan Ferreira', o: '2', m: '0', r: '20', w: '0', dot: '2', f: '3', s: '0', wd: '1', nb: '0' },
    { name: 'George Linde', o: '4', m: '0', r: '46', w: '1', dot: '5', f: '2', s: '4', wd: '0', nb: '0' },
  ];

  const indiaBowling: BowlingData[] = [
    { name: 'Arshdeep Singh', o: '4', m: '0', r: '47', w: '1', dot: '9', f: '7', s: '1', wd: '4', nb: '0' },
    { name: 'W. Sundar', o: '4', m: '0', r: '30', w: '0', dot: '7', f: '2', s: '1', wd: '2', nb: '0' },
    { name: 'Jasprit Bumrah', o: '4', m: '0', r: '17', w: '2', dot: '15', f: '0', s: '0', wd: '2', nb: '0' },
    { name: 'V. Chakravarthy', o: '4', m: '0', r: '53', w: '4', dot: '7', f: '3', s: '5', wd: '2', nb: '0' },
    { name: 'Hardik Pandya', o: '3', m: '0', r: '41', w: '1', dot: '3', f: '5', s: '2', wd: '0', nb: '0' },
    { name: 'Abhishek Sharma', o: '1', m: '0', r: '13', w: '0', dot: '1', f: '1', s: '1', wd: '0', nb: '0' },
  ];

  const activeBatting = activeInnings === 1 ? indiaBatting : saBatting;
  const activeBowling = activeInnings === 1 ? saBowling : indiaBowling;
  const teamName = activeInnings === 1 ? 'India' : 'South Africa';
  const teamFlag = activeInnings === 1 ? 'https://flagcdn.com/w160/in.png' : 'https://flagcdn.com/w160/za.png';
  const oversInfo = activeInnings === 1 ? '(20 ovs maximum)' : '(T:232 runs from 20 ovs)';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2" style={{ color: 'white' }}>←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="bodyBold" style={styles.headerTitle}>Score Card - India Vs South Africa - 5th iT20</ArenaText>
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
                <Image source={{ uri: teamFlag }} style={styles.headerFlag} />
                <ArenaText variant="bodyBold" style={{ fontSize: 18 }}>{teamName}</ArenaText>
                <ArenaText variant="caption" style={{ opacity: 0.5 }}> {oversInfo}</ArenaText>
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

                {activeBatting.map((player, idx) => (
                  <BattingRow 
                    key={idx}
                    name={player.name} 
                    outType={player.out} 
                    r={player.r} 
                    b={player.b} 
                    m={player.m} 
                    f={player.f} 
                    s={player.s} 
                    sr={player.sr} 
                    highlight={player.highlight} 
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
                   <ArenaText variant="body" style={{ opacity: 0.6 }}>20 Ov (RR: 11.55)</ArenaText>
                   <ArenaText variant="h3">231/5</ArenaText>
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

                {activeBowling.map((bowler, idx) => (
                   <BowlingRow 
                    key={idx}
                    name={bowler.name} 
                    o={bowler.o} 
                    m={bowler.m} 
                    r={bowler.r} 
                    w={bowler.w} 
                    dot={bowler.dot} 
                    f={bowler.f} 
                    s={bowler.s} 
                    wd={bowler.wd} 
                    nb={bowler.nb} 
                    highlight={bowler.highlight} 
                    onPress={() => onPlayerPress?.(bowler.name)}
                   />
                ))}
             </View>

             <View style={styles.wicketsSection}>
                <ArenaText variant="caption" style={styles.categoryTitle}>Fall of wickets</ArenaText>
                {activeInnings === 1 ? (
                  <>
                    <WicketRow num="1" score="63" name="Abhishek Sharma" ov="5.4" />
                    <WicketRow num="2" score="97" name="Sanju Samson" ov="9.1" />
                    <WicketRow num="3" score="115" name="Jitesh Sharma" ov="12.1" />
                    <WicketRow num="4" score="220" name="Suryakumar Yadav" ov="19.3" />
                    <WicketRow num="5" score="227" name="Shivam Dube" ov="19.5" />
                  </>
                ) : (
                  <>
                    <WicketRow num="1" score="69" name="Reeza Hendricks" ov="6.3" />
                    <WicketRow num="2" score="120" name="Quinton de Kock" ov="9.1" />
                    <WicketRow num="3" score="122" name="Dewald Brevis" ov="11.1" />
                    <WicketRow num="4" score="135" name="Aiden Markram" ov="12.3" />
                    <WicketRow num="5" score="135" name="Donovan Ferreira" ov="12.4" />
                    <WicketRow num="6" score="154" name="David Miller" ov="14.4" />
                    <WicketRow num="7" score="163" name="George Linde" ov="15.2" />
                    <WicketRow num="8" score="177" name="Marco Jansen" ov="16.1" />
                  </>
                )}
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
  }
});
