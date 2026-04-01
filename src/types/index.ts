export type SlotType = 'morning' | 'noon' | 'evening';

export interface Question {
  id: string;
  question_text: string;
  answers: Answer[];
  slot_type: SlotType;
  date: string;
  image_url?: string;
}

export interface Answer {
  index: number;
  text: string;
  is_correct: boolean;
}

export interface UserAnswer {
  id: string;
  user_id: string;
  question_id: string;
  selected_answer: number;
  is_correct: boolean;
  response_time_ms: number;
  invalidated: boolean;
  points_earned: number;
  answered_at: string;
}

export interface LeaderboardEntry {
  user_id: string;
  username: string;
  total_score: number;
  correct_count: number;
  answered_count: number;
  total_time_ms: number;
  avg_time_ms: number;
  wins: number;
}

export type HistoryStatus = 'correct' | 'wrong' | 'unanswered';

export interface HistoryItem {
  question_id: string;
  question_text: string;
  slot_type: SlotType;
  date: string;
  status: HistoryStatus;
}

export interface PlayerQuestionResult {
  user_id: string;
  username: string;
  is_correct: boolean;
  points_earned: number;
  invalidated: boolean;
  answered: boolean;
}

export interface DayHistory {
  date: string;
  items: HistoryItem[];
}

export interface User {
  id: string;
  email: string;
  username: string;
}

export type SlotStatus = 'upcoming' | 'active' | 'answered_correct' | 'answered_wrong' | 'missed';

export interface SlotInfo {
  type: SlotType;
  label: string;
  startHour: number;
  endHour: number;
  status: SlotStatus;
  questionId?: string;
}
