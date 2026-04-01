import { supabase } from './supabase';

export interface BombLeaderboardEntry {
  user_id: string;
  username: string;
  best_score: number;
  best_time_ms: number;
}

export async function hasPlayedBombToday(userId: string): Promise<boolean> {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0).toISOString();
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).toISOString();

  const { data } = await supabase
    .from('bomb_sessions')
    .select('id')
    .eq('user_id', userId)
    .gte('played_at', startOfDay)
    .lte('played_at', endOfDay)
    .limit(1);

  return (data?.length ?? 0) > 0;
}

export async function saveBombSession(
  userId: string,
  correctCount: number,
  timeSurvivedMs: number
): Promise<void> {
  await supabase.from('bomb_sessions').insert({
    user_id: userId,
    correct_count: correctCount,
    time_survived_ms: timeSurvivedMs,
  });
}

export async function getBombLeaderboard(): Promise<BombLeaderboardEntry[]> {
  const { data, error } = await supabase.rpc('get_bomb_leaderboard');
  if (error || !data) return [];
  return data as BombLeaderboardEntry[];
}

export async function getRandomQuestions(): Promise<any[]> {
  const { data, error } = await supabase.rpc('get_random_questions', { p_limit: 200 });
  if (error || !data) return [];
  return data;
}
