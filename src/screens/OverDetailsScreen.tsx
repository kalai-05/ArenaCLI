import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Theme } from '../theme/theme';
import { ArenaText } from '../components/ArenaText';

interface Ball {
  result: string;
  isWicket?: boolean;
}

interface Over {
  number: number;
  bowler: string;
  score: string;
  balls: Ball[];
  totalScore: string;
}

export const OverDetailsScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const overs: Over[] = [
    { number: 15, bowler: 'L. Ngidi', score: '12-0', totalScore: 'IND 170-3', balls: [{result: '1'}, {result: '1'}, {result: '2'}, {result: '4'}, {result: '0'}, {result: '4'}] },
    { number: 14, bowler: 'G. Linde', score: '27-0', totalScore: 'IND 158-3', balls: [{result: '6'}, {result: '1'}, {result: '4'}, {result: '6'}, {result: '6'}, {result: '4'}] },
    { number: 13, bowler: 'C. Bosch', score: '16-0', totalScore: 'IND 131-3', balls: [{result: 'W', isWicket: true}, {result: '6'}, {result: '1'}, {result: '4'}, {result: '1'}, {result: '4'}] },
    { number: 12, bowler: 'G. Linde', score: '6-0', totalScore: 'IND 115-2', balls: [{result: '0'}, {result: '1'}, {result: '1'}, {result: '2'}, {result: '1'}, {result: '1'}] },
    { number: 11, bowler: 'O. Baartman', score: '8-0', totalScore: 'IND 109-2', balls: [{result: '4'}, {result: '0'}, {result: '1'}, {result: 'W', isWicket: true}, {result: '0'}, {result: '1'}, {result: '1'}] },
    { number: 10, bowler: 'G. Linde', score: '4-1', totalScore: 'IND 101-2', balls: [{result: 'W', isWicket: true}, {result: '1'}, {result: '0'}, {result: '1'}, {result: '1'}, {result: '1'}] },
    { number: 9, bowler: 'D. Ferreira', score: '12-0', totalScore: 'IND 97-1', balls: [{result: '4'}, {result: '4'}, {result: '1'}, {result: '1'}, {result: '1'}, {result: '1'}] },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArenaText variant="h2">←</ArenaText>
          </TouchableOpacity>
          <ArenaText variant="h3">India vs South Africa 5th iT20</ArenaText>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {overs.map((over, idx) => (
            <TouchableOpacity key={idx} style={styles.overCard} activeOpacity={0.7}>
               <View style={styles.overTop}>
                  <View style={styles.overTitleCol}>
                    <ArenaText variant="h2" style={styles.overNum}>Over {over.number}</ArenaText>
                    <ArenaText variant="caption" style={styles.bowlerText}>{over.bowler}</ArenaText>
                  </View>
                  <View style={styles.scoreCol}>
                     <ArenaText variant="bodyBold" style={{ color: Theme.colors.secondary }}>{over.score}</ArenaText>
                     <ArenaText variant="caption" style={{ opacity: 0.6 }}>{over.totalScore}</ArenaText>
                  </View>
               </View>

               <View style={styles.ballsRow}>
                  {over.balls.map((ball, bIdx) => (
                    <View 
                      key={bIdx} 
                      style={[
                        styles.ballCircle, 
                        ball.isWicket && styles.wicketBall,
                        ball.result === '4' && styles.fourBall,
                        ball.result === '6' && styles.sixBall,
                      ]}
                    >
                       <ArenaText 
                         variant="caption" 
                         style={[styles.ballText, (ball.isWicket || ball.result === '4' || ball.result === '6') && { color: 'white' }]}
                       >
                         {ball.result}
                       </ArenaText>
                    </View>
                  ))}
                  <View style={styles.moreCircle}>
                     <ArenaText variant="caption">···</ArenaText>
                  </View>
               </View>

               <View style={styles.overFooter}>
                  <ArenaText variant="caption" style={styles.detailLink}>Tab to see ball-by-ball analysis</ArenaText>
               </View>
            </TouchableOpacity>
          ))}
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
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  backBtn: {
    width: 40,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  overCard: {
    backgroundColor: '#1c2431',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  overTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  overTitleCol: {
    gap: 4,
  },
  overNum: {
    fontSize: 22,
  },
  bowlerText: {
    opacity: 0.7,
  },
  scoreCol: {
    alignItems: 'flex-end',
    gap: 4,
  },
  ballsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  ballCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  moreCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  wicketBall: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
    shadowColor: '#EF4444',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  fourBall: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  sixBall: {
    backgroundColor: '#A855F7',
    borderColor: '#A855F7',
    shadowColor: '#A855F7',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  overFooter: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
  },
  detailLink: {
    color: Theme.colors.secondary,
    opacity: 0.8,
  }
});
