import { supabase } from './supabase';
import { DayHistory, HistoryItem, SlotType } from '../types';

const SLOT_ORDER: Record<SlotType, number> = { morning: 0, noon: 1, evening: 2 };

// Hour at which each slot ends (local time) — question only visible after this
const SLOT_END_HOUR: Record<SlotType, number> = { morning: 10, noon: 14, evening: 21 };

export async function getHistory(userId: string): Promise<DayHistory[]> {
  const todayStr = new Date().toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });
  const twoWeeksAgo = new Date();
  twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 13);
  const startDate = twoWeeksAgo.toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });

  // Get all questions from the past 2 weeks
  const { data: questions } = await supabase
    .from('questions')
    .select('id, question_text, date, slot_type')
    .gte('date', startDate)
    .lte('date', todayStr);

  if (!questions || questions.length === 0) return [];

  // Hide today's questions whose slot hasn't ended yet (anti-cheat)
  const currentHour = new Date().getHours();
  const visibleQuestions = questions.filter((q) => {
    if (q.date < todayStr) return true;
    return currentHour >= SLOT_END_HOUR[q.slot_type as SlotType];
  });

  if (visibleQuestions.length === 0) return [];

  const questionIds = visibleQuestions.map((q) => q.id);

  // Get user's answers for those questions
  const { data: answers } = await supabase
    .from('user_answers')
    .select('question_id, is_correct, invalidated')
    .eq('user_id', userId)
    .in('question_id', questionIds);

  // Build answer map
  const answerMap = new Map<string, { is_correct: boolean; invalidated: boolean }>();
  for (const answer of answers ?? []) {
    answerMap.set(answer.question_id, answer);
  }

  // Group by date
  const dayMap = new Map<string, HistoryItem[]>();
  for (const question of visibleQuestions) {
    const answer = answerMap.get(question.id);
    const item: HistoryItem = {
      question_id: question.id,
      question_text: question.question_text,
      slot_type: question.slot_type as SlotType,
      date: question.date,
      status: answer
        ? answer.is_correct && !answer.invalidated ? 'correct' : 'wrong'
        : 'unanswered',
    };

    if (!dayMap.has(question.date)) {
      dayMap.set(question.date, []);
    }
    dayMap.get(question.date)!.push(item);
  }

  // Sort items within each day by slot order, then sort days DESC
  const result: DayHistory[] = Array.from(dayMap.entries()).map(([date, items]) => ({
    date,
    items: items.sort((a, b) => SLOT_ORDER[b.slot_type] - SLOT_ORDER[a.slot_type]),
  }));

  return result.sort((a, b) => b.date.localeCompare(a.date));
}
