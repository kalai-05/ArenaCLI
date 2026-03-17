import React, { useCallback, useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { Theme, FontConfig } from './src/theme/theme';
import { SplashScreen as ArenaSplash } from './src/screens/SplashScreen';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { AuthScreen } from './src/screens/AuthScreen';
import { SelectionScreen } from './src/screens/SelectionScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { StadiumDetailScreen } from './src/screens/StadiumDetailScreen';
import { StatsDetailScreen } from './src/screens/StatsDetailScreen';
import { ScorecardScreen } from './src/screens/ScorecardScreen';
import { PlayerDetailScreen } from './src/screens/PlayerDetailScreen';
import { SearchScreen } from './src/screens/SearchScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { LineLengthScreen } from './src/screens/LineLengthScreen';
import { PlayViewScreen } from './src/screens/PlayViewScreen';
import { WagonWheelScreen } from './src/screens/WagonWheelScreen';
import { OverDetailsScreen } from './src/screens/OverDetailsScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MatchSummaryScreen } from './src/screens/MatchSummaryScreen';
import { ComparePlayersScreen } from './src/screens/ComparePlayersScreen';
import { BallDetailScreen } from './src/screens/BallDetailScreen';

SplashScreen.preventAutoHideAsync();

type AppState = 'splash' | 'onboarding' | 'signin' | 'signup' | 'follow-teams' | 'follow-players' | 'home' | 'stadium' | 'stats' | 'scorecard' | 'player' | 'search' | 'profile' | 'linelength' | 'playview' | 'wagonwheel' | 'over-details' | 'ball-detail' | 'compare' | 'match-summary';

export default function App() {
  const [appState, setAppState] = useState<AppState>('home');
  const [selectedPlayerId, setSelectedPlayerId] = useState('p2');
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [fontsLoaded] = useFonts(FontConfig);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  const handleSplashFinish = () => setAppState('onboarding');
  const handleOnboardingSignIn = () => setAppState('signin');
  const handleOnboardingSignUp = () => setAppState('signup');
  const handleAuthSuccess = () => setAppState('follow-teams');
  const handleFollowTeamsDone = () => setAppState('follow-players');
  const handleFollowPlayersDone = () => setAppState('home');
  const handleBackToOnboarding = () => setAppState('onboarding');
  const logout = () => setAppState('onboarding');
  const goToHome = () => setAppState('home');

  const teams = [
    { id: '1', name: 'India', imageUrl: 'https://flagcdn.com/w320/in.png', isFlag: true },
    { id: '2', name: 'England', imageUrl: 'https://flagcdn.com/w320/gb.png', isFlag: true },
    { id: '3', name: 'South Africa', imageUrl: 'https://flagcdn.com/w320/za.png', isFlag: true },
    { id: '4', name: 'Australia', imageUrl: 'https://flagcdn.com/w320/au.png', isFlag: true },
    { id: '5', name: 'USA', imageUrl: 'https://flagcdn.com/w320/us.png', isFlag: true },
    { id: '6', name: 'West Indies', imageUrl: 'https://flagcdn.com/w320/vg.png', isFlag: true },
  ];

  const PLAYER_DETAILS: Record<string, any> = {
    'p1': {
      id: 'p1',
      name: 'Marco Jansen',
      titleName: 'Marco Jansen',
      avatar: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322699.png',
      flag: 'https://flagcdn.com/w160/za.png',
      born: 'Klerksdorp, SA',
      age: '25 May, 1995',
      style: 'Left Hand Fast',
      styleLabel: 'Bowling Style',
      stats2425: [
        { label: 'Matches', value: '7' },
        { label: 'Innings', value: '7' },
        { label: 'Wickets', value: '11' },
        { label: 'Economy', value: '9.10' },
        { label: 'Econ vs RHB', value: '10.42' },
        { label: 'Econ vs LHB', value: '9.67' },
        { label: 'Average/RHB', value: '28.47' },
        { label: 'Average/LHB', value: '24.89' },
      ],
      statsAllTime: [
        { label: 'Matches', value: '23' },
        { label: 'Innings', value: '23' },
        { label: 'Wickets', value: '21' },
        { label: 'Economy', value: '8.49' },
        { label: 'Econ vs RHB', value: '8.21' },
        { label: 'Econ vs LHB', value: '8.93' },
        { label: 'Average/RHB', value: '23' },
        { label: 'Average/LHB', value: '26' },
      ],
      metrics2425: [
        { label: 'Economy', value: '9.10', xLabel: 'xEconomy', xValue: '11.15' },
        { label: 'Wickets', value: '11', xLabel: 'xWickets', xValue: '8.76' },
        { label: 'BPB', value: '4.7', xLabel: 'xBPM', xValue: '3.15' },
        { label: 'Extra per over', value: '0.47', xLabel: 'xExtra per over', xValue: '0.7' },
      ],
      metricsAllTime: [
        { label: 'Economy', value: '8.49', xLabel: 'xEconomy', xValue: '12.12' },
        { label: 'Wickets', value: '21', xLabel: 'xWickets', xValue: '17.89' },
        { label: 'BPB', value: '5.15', xLabel: 'xBPM', xValue: '3.72' },
        { label: 'Extra per over', value: '0.51', xLabel: 'xExtra per over', xValue: '0.74' },
      ],
    },
    'p2': {
      id: 'p2',
      name: 'Hardik Pandya',
      titleName: 'Hardik Pandya',
      avatar: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322646.png',
      flag: 'https://flagcdn.com/w160/in.png',
      born: 'Baroda, India',
      age: '11 Oct, 1993',
      style: 'Right Hand',
      styleLabel: 'Batting Style',
      stats2425: [
        { label: 'Matches', value: '18' },
        { label: 'Innings', value: '15' },
        { label: 'Average', value: '35' },
        { label: 'Avg/Fast', value: '31' },
        { label: 'Avg/Spin', value: '40' },
        { label: 'BPB/Fast', value: '3.7' },
        { label: 'BPB/Spin', value: '2.27' },
        { label: 'Strike Rate', value: '155' },
        { label: 'SR/Fast', value: '151.25' },
        { label: 'SR/Spin', value: '179.8' },
      ],
      statsAllTime: [
        { label: 'Matches', value: '124' },
        { label: 'Innings', value: '97' },
        { label: 'Average', value: '28.60' },
        { label: 'Avg/Fast', value: '30' },
        { label: 'Avg/Spin', value: '39' },
        { label: 'BPB/Fast', value: '4' },
        { label: 'BPB/Spin', value: '2.5' },
        { label: 'Strike Rate', value: '143.51' },
        { label: 'SR/Fast', value: '147' },
        { label: 'SR/Spin', value: '192.51' },
      ],
      metrics2425: [
        { label: 'Average', value: '35', xLabel: 'xAverage', xValue: '28.73' },
        { label: 'Balls Per Boundary', value: '2.1', xLabel: 'xBPM', xValue: '3.99' },
        { label: 'Strike Rate', value: '175', xLabel: 'xStrike Rate', xValue: '161' },
      ],
      metricsAllTime: [
        { label: 'Average', value: '28.60', xLabel: 'xAverage', xValue: '18.99' },
        { label: 'Balls Per Boundary', value: '2', xLabel: 'xBPM', xValue: '4.1' },
        { label: 'Strike Rate', value: '148', xLabel: 'xStrike Rate', xValue: '137' },
      ],
    },
    'p3': {
      id: 'p3',
      name: 'Tilak Varma',
      titleName: 'Tilak Varma',
      avatar: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/349400/349413.png',
      flag: 'https://flagcdn.com/w160/in.png',
      born: 'Hyderabad, India',
      age: '08 Nov, 2002',
      style: 'Left Hand',
      styleLabel: 'Batting Style',
      stats2425: [
        { label: 'Matches', value: '14' },
        { label: 'Innings', value: '14' },
        { label: 'Average', value: '51.43' },
        { label: 'Avg/Fast', value: '38' },
        { label: 'Avg/Spin', value: '43' },
        { label: 'BPB/Fast', value: '3.91' },
        { label: 'BPB/Spin', value: '3.47' },
        { label: 'Strike Rate', value: '144.09' },
        { label: 'SR/Fast', value: '140' },
        { label: 'SR/Spin', value: '165' },
      ],
      statsAllTime: [
        { label: 'Matches', value: '40' },
        { label: 'Innings', value: '37' },
        { label: 'Average', value: '49.29' },
        { label: 'Avg/Fast', value: '41' },
        { label: 'Avg/Spin', value: '53' },
        { label: 'BPB/Fast', value: '4.22' },
        { label: 'BPB/Spin', value: '3.79' },
        { label: 'Strike Rate', value: '144.09' },
        { label: 'SR/Fast', value: '141' },
        { label: 'SR/Spin', value: '157' },
      ],
      metrics2425: [
        { label: 'Average', value: '51.43', xLabel: 'xAverage', xValue: '37' },
        { label: 'Balls Per Boundary', value: '3.75', xLabel: 'xBPM', xValue: '4.90' },
        { label: 'Strike Rate', value: '140.09', xLabel: 'xStrike Rate', xValue: '122.95' },
      ],
      metricsAllTime: [
        { label: 'Average', value: '49.29', xLabel: 'xAverage', xValue: '34.79' },
        { label: 'Balls Per Boundary', value: '4.11', xLabel: 'xBPM', xValue: '5.01' },
        { label: 'Strike Rate', value: '135.53', xLabel: 'xStrike Rate', xValue: '120.89' },
      ],
    }
  };



  const players = [
    { id: 'p1', name: 'Marco Jansen', subtitle: 'South Africa', imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322699.png' },
    { id: 'p2', name: 'Hardik Pandya', subtitle: 'India', imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322646.png' },
    { id: 'p3', name: 'Tilak Varma', subtitle: 'India', imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/349400/349413.png' },
    { id: 'p4', name: 'Quinton de Kock', subtitle: 'South Africa', imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322697.png' },
    { id: 'p5', name: 'Shai Hope', subtitle: 'West Indies', imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/320100/320172.png' },
    { id: 'p6', name: 'Jos Buttler', subtitle: 'England', imageUrl: 'https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_320/lsci/db/PICTURES/CMS/322600/322615.png' },
  ];

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View 
        style={styles.container} 
        onLayout={onLayoutRootView}
      >
        <StatusBar barStyle="light-content" />
        {appState === 'splash' && <ArenaSplash onFinish={handleSplashFinish} />}
        {appState === 'onboarding' && (
          <OnboardingScreen 
            onSignUp={handleOnboardingSignUp} 
            onSignIn={handleOnboardingSignIn} 
          />
        )}
        {(appState === 'signin' || appState === 'signup') && (
          <AuthScreen 
            initialMode={appState} 
            onSuccess={handleAuthSuccess} 
            onBack={handleBackToOnboarding}
          />
        )}
        {appState === 'follow-teams' && (
          <SelectionScreen 
            title="FOLLOW YOUR TEAMS" 
            items={teams}
            onContinue={handleFollowTeamsDone}
            onBack={() => setAppState('signin')}
          />
        )}
        {appState === 'follow-players' && (
          <SelectionScreen 
            title="FOLLOW YOUR PLAYERS" 
            items={players}
            onContinue={handleFollowPlayersDone}
            onBack={() => setAppState('follow-teams')}
          />
        )}
        {appState === 'home' && (
          <HomeScreen 
            onStadiumPress={() => setAppState('stadium')} 
            onStatsPress={() => setAppState('stats')} 
            onScorecardPress={(id) => {
              if (id) setSelectedMatchId(id);
              setAppState('scorecard');
            }}
            onPlayerPress={(id) => {
              if (id) setSelectedPlayerId(id);
              setAppState('player');
            }}
            onSearchPress={() => setAppState('search')}
            onProfilePress={() => setAppState('profile')}
            onPlayViewPress={(id) => {
              if (id) setSelectedMatchId(id);
              setAppState('playview');
            }}
            onChartSwitch={(tab) => {
              if (tab === 'Line/Length') setAppState('linelength');
              if (tab === 'Wagon Wheel') setAppState('wagonwheel');
              if (tab === 'Over Details') setAppState('over-details');
            }}
          />
        )}
        {appState === 'stadium' && <StadiumDetailScreen onBack={goToHome} />}
        {appState === 'stats' && <StatsDetailScreen title="Average Score" onBack={goToHome} />}
        {appState === 'scorecard' && (
          <ScorecardScreen 
            matchId={selectedMatchId || ''}
            onBack={goToHome} 
            onPlayerPress={(name) => {
              // Simple mapping for demo
              if (name.includes('Pandya')) setSelectedPlayerId('p2');
              else if (name.includes('Tilak')) setSelectedPlayerId('p3');
              else if (name.includes('Jansen')) setSelectedPlayerId('p1');
              setAppState('player');
            }}
          />
        )}
        {appState === 'player' && (
          <PlayerDetailScreen 
            playerId={selectedPlayerId} 
            onBack={goToHome} 
            onCompare={() => setAppState('compare')} 
          />
        )}
        {appState === 'search' && <SearchScreen onBack={goToHome} />}
        {appState === 'profile' && <ProfileScreen onBack={goToHome} onLogout={logout} />}
        {appState === 'linelength' && <LineLengthScreen onBack={goToHome} />}
        {appState === 'playview' && (
          <PlayViewScreen 
            matchId={selectedMatchId || ''}
            onBack={goToHome} 
            onBallPress={() => setAppState('ball-detail')} 
          />
        )}
        {appState === 'wagonwheel' && (
          <WagonWheelScreen 
            matchId={selectedMatchId || ''}
            onBack={goToHome} 
          />
        )}
        {appState === 'over-details' && <OverDetailsScreen onBack={goToHome} />}
        {appState === 'ball-detail' && <BallDetailScreen onBack={() => setAppState('playview')} />}
        {appState === 'compare' && <ComparePlayersScreen onBack={() => setAppState('player')} />}
        {appState === 'match-summary' && <MatchSummaryScreen onBack={goToHome} />}
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
});

