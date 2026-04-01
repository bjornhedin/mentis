import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { supabase } from '../services/supabase';
import { saveBombSession } from '../services/bomb.service';

type Props = NativeStackScreenProps<any, 'BombResult'>;

export function BombResultScreen({ navigation, route }: Props) {
  const { score, timeSurvivedMs } = route.params as { score: number; timeSurvivedMs: number };

  useEffect(() => {
    saveResult();
  }, []);

  async function saveResult() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await saveBombSession(user.id, score, timeSurvivedMs);
  }

  const totalSeconds = Math.floor(timeSurvivedMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const timeDisplay = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>💥</Text>
      <Text style={styles.title}>Game Over !</Text>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{score}</Text>
          <Text style={styles.statLabel}>Bonnes réponses</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{timeDisplay}</Text>
          <Text style={styles.statLabel}>Temps survécu</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.leaderboardButton}
        onPress={() => navigation.replace('BombLeaderboard')}
        activeOpacity={0.8}
      >
        <Text style={styles.leaderboardText}>Voir le classement</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => navigation.replace('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.homeText}>Retour à l'accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginBottom: 48,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#2B2B2B',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 32,
    marginBottom: 48,
    width: '100%',
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 36,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 4,
    textAlign: 'center',
  },
  separator: {
    width: 1,
    height: 60,
    backgroundColor: '#3A3A3A',
    marginHorizontal: 16,
  },
  leaderboardButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    width: '100%',
    marginBottom: 12,
  },
  leaderboardText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  homeButton: {
    backgroundColor: '#3A3A3A',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    width: '100%',
  },
  homeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
