import { supabase } from './supabase';
import { Question, UserAnswer, SlotType } from '../types';
import { getTodayDateString } from '../utils/timeSlots';
import { calculatePoints, calculateStreakBonus, DAILY_PERFECT_BONUS } from '../utils/scoring';

export async function getQuestionForSlot(slotType: SlotType): Promise<Question | null> {
  const today = getTodayDateString();

  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('date', today)
    .eq('slot_type', slotType)
    .single();

  if (error || !data) return null;
  return data as Question;
}

export async function getTodayQuestions(): Promise<Question[]> {
  const today = getTodayDateString();

  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('date', today)
    .order('slot_type');

  if (error || !data) return [];
  return data as Question[];
}

async function getCurrentWeekStreak(userId: string): Promise<number> {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMonday);
  const mondayStr = monday.toISOString().split('T')[0];

  // Step 1: get this week's question IDs
  const { data: questions } = await supabase
    .from('questions')
    .select('id')
    .gte('date', mondayStr);

  if (!questions || questions.length === 0) return 0;
  const questionIds = questions.map((q) => q.id);

  // Step 2: get user's answers for those questions, most recent first
  const { data } = await supabase
    .from('user_answers')
    .select('is_correct, invalidated')
    .eq('user_id', userId)
    .in('question_id', questionIds)
    .order('answered_at', { ascending: false });

  if (!data) return 0;

  let streak = 0;
  for (const answer of data) {
    if (answer.is_correct && !answer.invalidated) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

async function getCurrentTotalScore(userId: string): Promise<number> {
  const { data } = await supabase
    .from('user_answers')
    .select('points_earned')
    .eq('user_id', userId)
    .eq('invalidated', false);

  return data?.reduce((sum, a) => sum + (a.points_earned ?? 0), 0) ?? 0;
}

async function getTodayCorrectCount(userId: string): Promise<number> {
  const today = getTodayDateString();

  const { data: questions } = await supabase
    .from('questions')
    .select('id')
    .eq('date', today);

  if (!questions || questions.length === 0) return 0;

  const questionIds = questions.map((q) => q.id);

  const { data } = await supabase
    .from('user_answers')
    .select('id')
    .eq('user_id', userId)
    .eq('is_correct', true)
    .eq('invalidated', false)
    .in('question_id', questionIds);

  return data?.length ?? 0;
}

export async function submitAnswer(
  userId: string,
  questionId: string,
  selectedAnswer: number,
  isCorrect: boolean,
  responseTimeMs: number
): Promise<{ answer: UserAnswer; streakCount: number; dailyBonus: number; streakBonus: number }> {
  let basePoints = calculatePoints(isCorrect, responseTimeMs);

  // Cap penalty so total score never goes below 0
  if (basePoints < 0) {
    const currentTotal = await getCurrentTotalScore(userId);
    basePoints = Math.max(basePoints, -currentTotal);
  }

  let streakBonus = 0;
  let dailyBonus = 0;
  let streakCount = 0;

  if (isCorrect) {
    streakCount = await getCurrentWeekStreak(userId);
    streakBonus = calculateStreakBonus(streakCount);

    const todayCorrect = await getTodayCorrectCount(userId);
    if (todayCorrect === 2) {
      dailyBonus = DAILY_PERFECT_BONUS;
    }
  }

  const pointsEarned = basePoints + streakBonus + dailyBonus;

  const { data, error } = await supabase
    .from('user_answers')
    .insert({
      user_id: userId,
      question_id: questionId,
      selected_answer: selectedAnswer,
      is_correct: isCorrect,
      response_time_ms: responseTimeMs,
      points_earned: pointsEarned,
      invalidated: false,
      answered_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return {
    answer: data as UserAnswer,
    streakCount: isCorrect ? streakCount + 1 : 0,
    streakBonus,
    dailyBonus,
  };
}

export async function submitAbandonedAnswer(
  userId: string,
  questionId: string,
  responseTimeMs: number
): Promise<void> {
  await supabase
    .from('user_answers')
    .insert({
      user_id: userId,
      question_id: questionId,
      selected_answer: -1,
      is_correct: false,
      response_time_ms: responseTimeMs,
      points_earned: 0,
      invalidated: true,
      answered_at: new Date().toISOString(),
    });
}

export async function getUserAnswersToday(userId: string): Promise<UserAnswer[]> {
  const today = getTodayDateString();

  // Get today's question IDs first, then match answers
  const { data: questions } = await supabase
    .from('questions')
    .select('id')
    .eq('date', today);

  if (!questions || questions.length === 0) return [];

  const questionIds = questions.map((q) => q.id);

  const { data, error } = await supabase
    .from('user_answers')
    .select('*')
    .eq('user_id', userId)
    .in('question_id', questionIds);

  if (error || !data) return [];
  return data as UserAnswer[];
}

export async function hasUserAnsweredQuestion(
  userId: string,
  questionId: string
): Promise<boolean> {
  const { data } = await supabase
    .from('user_answers')
    .select('id')
    .eq('user_id', userId)
    .eq('question_id', questionId)
    .limit(1);

  return (data?.length ?? 0) > 0;
}
