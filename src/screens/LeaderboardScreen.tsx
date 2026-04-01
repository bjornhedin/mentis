import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLeaderboard } from '../services/leaderboard.service';
import { LeaderboardEntry } from '../types';

type Props = NativeStackScreenProps<any, 'Leaderboard'>;

type Snapshot = { date: string; positions: Record<string, number> };

function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

function getYesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

export function LeaderboardScreen({ navigation }: Props) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [rankChanges, setRankChanges] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    const data = await getLeaderboard();
    setEntries(data);

    const todayStr = getTodayStr();
    const yesterdayStr = getYesterdayStr();

    // Load yesterday's snapshot for comparison
    const raw = await AsyncStorage.getItem(`leaderboard_snapshot_${yesterdayStr}`);
    if (raw) {
      const snapshot: Snapshot = JSON.parse(raw);
      const changes: Record<string, number> = {};
      data.forEach((entry, index) => {
        const currentRank = index + 1;
        const prevRank = snapshot.positions[entry.user_id];
        if (prevRank !== undefined && prevRank !== currentRank) {
          changes[entry.user_id] = prevRank - currentRank; // positive = moved up
        }
      });
      setRankChanges(changes);
    }

    // Save today's snapshot (overwrite if already exists)
    const todayPositions: Record<string, number> = {};
    data.forEach((entry, index) => { todayPositions[entry.user_id] = index + 1; });
    await AsyncStorage.setItem(
      `leaderboard_snapshot_${todayStr}`,
      JSON.stringify({ date: todayStr, positions: todayPositions })
    );

    setLoading(false);
  }

  function renderItem({ item, index }: { item: LeaderboardEntry; index: number }) {
    const rank = index + 1;
    const avgTime = item.avg_time_ms > 0
      ? (item.avg_time_ms / 1000).toFixed(1)
      : '-';
    const change = rankChanges[item.user_id];

    return (
      <View style={styles.row}>
        <Text style={styles.rank}>{rank}</Text>
        <View style={styles.nameContainer}>
          <Text style={styles.name} numberOfLines={1}>
            {item.wins > 0 ? (item.wins === 1 ? '⭐ ' : `${item.wins}⭐ `) : ''}{item.username.toUpperCase()}
          </Text>
          {change !== undefined && change !== 0 && (
            <Text style={[styles.arrow, change > 0 ? styles.arrowUp : styles.arrowDown]}>
              {change > 0 ? `▲ ${change}` : `▼ ${Math.abs(change)}`}
            </Text>
          )}
        </View>
        <Text style={styles.score}>{item.total_score}</Text>
        <Text style={styles.time}>{avgTime}s</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Classement</Text>

      <View style={styles.headerRow}>
        <Text style={styles.headerRank}>#</Text>
        <Text style={styles.headerName}>Joueur</Text>
        <Text style={styles.headerScore}>Score</Text>
        <Text style={styles.headerTime}>Moy.</Text>
      </View>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.user_id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucun joueur pour l'instant</Text>
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('History')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Voir l'historique</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buttonSecondary]}
        onPress={() => navigation.replace('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonTextSecondary}>Retour à l'accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2B2B2B',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2B2B2B',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A3A',
  },
  headerRank: {
    width: 30,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
  },
  headerName: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
  },
  headerScore: {
    width: 60,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    textAlign: 'center',
  },
  headerTime: {
    width: 50,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    textAlign: 'right',
  },
  list: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rank: {
    width: 30,
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
  },
  nameContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 14,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
    flexShrink: 1,
  },
  arrow: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
  },
  arrowUp: {
    color: '#5DBB3F',
  },
  arrowDown: {
    color: '#E05252',
  },
  score: {
    width: 60,
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  time: {
    width: 50,
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    textAlign: 'right',
  },
  empty: {
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
    color: '#8A8A8A',
    marginTop: 40,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
    marginHorizontal: 24,
  },
  buttonSecondary: {
    backgroundColor: '#383838',
    marginBottom: 32,
  },
  buttonText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  buttonTextSecondary: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
