const QUIZ_DURATION_MS = 30 * 1000; // 30 secondes (timer affiché)
const BONUS_WINDOW_MS = 10 * 1000;  // bonus calculé sur les 10 premières secondes
const BASE_POINTS = 100;
const MAX_BONUS = 100;
const WRONG_ANSWER_PENALTY = -50;
export const STREAK_BONUS_PER = 10;
export const DAILY_PERFECT_BONUS = 100;

/**
 * Calculate points earned for a single answer.
 * Correct: 100 (base) + 100 × (1 - time/10000)² si < 10s, sinon 100 flat
 * Wrong: -100
 * Abandoned (timer expiré): 0 (géré séparément dans submitAbandonedAnswer)
 */
export function calculatePoints(isCorrect: boolean, responseTimeMs: number): number {
  if (!isCorrect) return WRONG_ANSWER_PENALTY;
  const timeRatio = 1 - Math.min(responseTimeMs, BONUS_WINDOW_MS) / BONUS_WINDOW_MS;
  const timeBonus = Math.round(MAX_BONUS * timeRatio * timeRatio);
  return BASE_POINTS + timeBonus;
}

export function calculateStreakBonus(streakCount: number): number {
  return streakCount * STREAK_BONUS_PER;
}

export function isTimeExpired(startTime: number): boolean {
  return Date.now() - startTime >= QUIZ_DURATION_MS;
}

export const QUIZ_DURATION = QUIZ_DURATION_MS;
