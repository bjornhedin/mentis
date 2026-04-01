-- ============================================
-- QuizDuel POC - Supabase Database Schema
-- ============================================

-- 1. Users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  username TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Questions table
CREATE TYPE slot_type AS ENUM ('morning', 'noon', 'evening');

CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_text TEXT NOT NULL,
  answers JSONB NOT NULL, -- [{index, text, is_correct}]
  slot_type slot_type NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(date, slot_type)
);

-- 3. User answers table
CREATE TABLE user_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  selected_answer INT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT false,
  response_time_ms INT NOT NULL DEFAULT 0,
  invalidated BOOLEAN NOT NULL DEFAULT false,
  answered_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, question_id)
);

-- 4. Leaderboard view
CREATE OR REPLACE VIEW leaderboard AS
SELECT
  u.id AS user_id,
  u.username,
  COALESCE(SUM(CASE WHEN ua.is_correct AND NOT ua.invalidated THEN 1 ELSE 0 END), 0) AS total_score,
  COALESCE(SUM(CASE WHEN NOT ua.invalidated THEN ua.response_time_ms ELSE 0 END), 0) AS total_time_ms
FROM users u
LEFT JOIN user_answers ua ON ua.user_id = u.id
GROUP BY u.id, u.username;

-- ============================================
-- Row Level Security (RLS)
-- ============================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_answers ENABLE ROW LEVEL SECURITY;

-- Users: can read own data, insert own row
CREATE POLICY "Users can read own data"
  ON users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own data"
  ON users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Questions: all authenticated users can read today's questions
CREATE POLICY "Authenticated users can read questions"
  ON questions FOR SELECT
  TO authenticated
  USING (true);

-- User answers: users can read and insert their own answers
CREATE POLICY "Users can read own answers"
  ON user_answers FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own answers"
  ON user_answers FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own answers"
  ON user_answers FOR UPDATE
  USING (auth.uid() = user_id);

-- Leaderboard view: readable by all authenticated users
GRANT SELECT ON leaderboard TO authenticated;

-- ============================================
-- Indexes
-- ============================================

CREATE INDEX idx_questions_date_slot ON questions(date, slot_type);
CREATE INDEX idx_user_answers_user ON user_answers(user_id);
CREATE INDEX idx_user_answers_question ON user_answers(question_id);
