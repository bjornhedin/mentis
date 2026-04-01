import { supabase } from './supabase';
import { PlayerQuestionResult } from '../types';

export async function getQuestionResults(questionId: string): Promise<PlayerQuestionResult[]> {
  const { data, error } = await supabase.rpc('get_question_results', { p_question_id: questionId });
  if (error || !data) return [];
  return data as PlayerQuestionResult[];
}

export async function getFullQuestionResults(questionId: string): Promise<PlayerQuestionResult[]> {
  const { data, error } = await supabase.rpc('get_full_question_results', { p_question_id: questionId });
  if (error || !data) return [];

  const results = data as PlayerQuestionResult[];

  // Sort: correct → wrong → unanswered
  return results.sort((a, b) => {
    const rank = (r: PlayerQuestionResult) => {
      if (!r.answered) return 2;
      if (r.is_correct && !r.invalidated) return 0;
      return 1;
    };
    return rank(a) - rank(b);
  });
}

export async function getOwnAnswer(
  userId: string,
  questionId: string
): Promise<{ is_correct: boolean; points_earned: number; invalidated: boolean } | null> {
  const { data } = await supabase
    .from('user_answers')
    .select('is_correct, points_earned, invalidated')
    .eq('user_id', userId)
    .eq('question_id', questionId)
    .single();

  return data ?? null;
}
