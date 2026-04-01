import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getBombLeaderboard, BombLeaderboardEntry } from '../services/bomb.service';

type Props = NativeStackScreenProps<any, 'BombLeaderboard'>;

const RANK_MEDALS = ['🥇', '🥈', '🥉'];

export function BombLeaderboardScreen({ navigation }: Props) {
  const [entries, setEntries] = useState<BombLeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getBombLeaderboard();
    setEntries(data);
    setLoading(false);
  }

  function formatTime(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
  }

  function renderItem({ item, index }: { item: BombLeaderboardEntry; index: number }) {
    const rank = index < 3 ? RANK_MEDALS[index] : `${index + 1}.`;
    return (
      <View style={styles.row}>
        <Text style={styles.rank}>{rank}</Text>
        <View style={styles.info}>
          <Text style={styles.username}>{item.username}</Text>
          <Text style={styles.time}>{formatTime(item.best_time_ms)}</Text>
        </View>
        <Text style={styles.score}>{item.best_score} ✓</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💣 Mode Bombe</Text>
      <Text style={styles.subtitle}>Meilleur score de la semaine</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#FF6B35" style={styles.loader} />
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.user_id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.empty}>Aucune partie cette semaine</Text>
          }
        />
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Retour à l'accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginBottom: 28,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  loader: {
    flex: 1,
  },
  list: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2B2B2B',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  rank: {
    fontSize: 20,
    width: 40,
    textAlign: 'center',
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  info: {
    flex: 1,
    marginLeft: 8,
  },
  username: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
  },
  time: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 2,
  },
  score: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    color: '#FF6B35',
  },
  empty: {
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 40,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#2B2B2B',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
    marginHorizontal: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
