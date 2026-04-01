import { supabase } from './supabase';
import { LeaderboardEntry } from '../types';

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  const { data, error } = await supabase.rpc('get_leaderboard');

  if (error || !data) return [];
  return data as LeaderboardEntry[];
}

export async function getUserScore(userId: string): Promise<{ totalScore: number; totalTime: number }> {
  const { data, error } = await supabase
    .from('user_answers')
    .select('points_earned, response_time_ms')
    .eq('user_id', userId)
    .eq('invalidated', false);

  if (error || !data) return { totalScore: 0, totalTime: 0 };

  const totalScore = data.reduce((sum, a) => sum + (a.points_earned ?? 0), 0);
  const totalTime = data.reduce((sum, a) => sum + (a.response_time_ms ?? 0), 0);

  return { totalScore, totalTime };
}
