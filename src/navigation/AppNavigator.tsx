import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/SplashScreen';
import { AuthScreen } from '../screens/AuthScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { QuizScreen } from '../screens/QuizScreen';
import { ResultScreen } from '../screens/ResultScreen';
import { LeaderboardScreen } from '../screens/LeaderboardScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { QuestionDetailScreen } from '../screens/QuestionDetailScreen';
import { BombScreen } from '../screens/BombScreen';
import { BombResultScreen } from '../screens/BombResultScreen';
import { BombLeaderboardScreen } from '../screens/BombLeaderboardScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen name="Result" component={ResultScreen} />
      <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
      <Stack.Screen name="History" component={HistoryScreen} />
      <Stack.Screen name="QuestionDetail" component={QuestionDetailScreen} />
      <Stack.Screen
        name="Bomb"
        component={BombScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="BombResult"
        component={BombResultScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen name="BombLeaderboard" component={BombLeaderboardScreen} />
    </Stack.Navigator>
  );
}
