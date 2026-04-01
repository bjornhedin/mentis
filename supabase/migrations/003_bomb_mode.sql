-- Migration 003: Bomb Mode
-- Run this in Supabase SQL Editor

-- Table pour sauvegarder les sessions du mode bombe
CREATE TABLE IF NOT EXISTS bomb_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  correct_count INT NOT NULL DEFAULT 0,
  time_survived_ms INT NOT NULL DEFAULT 0,
  played_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE bomb_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read all bomb sessions"
  ON bomb_sessions FOR SELECT USING (true);

CREATE POLICY "Users can insert their own bomb sessions"
  ON bomb_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Classement bomb mode : meilleur score de la semaine par joueur
CREATE OR REPLACE FUNCTION get_bomb_leaderboard()
RETURNS TABLE(user_id UUID, username TEXT, best_score INT, best_time_ms INT)
LANGUAGE sql
STABLE SECURITY DEFINER
AS $$
  WITH week_best AS (
    SELECT
      bs.user_id,
      bs.correct_count,
      bs.time_survived_ms,
      ROW_NUMBER() OVER (
        PARTITION BY bs.user_id
        ORDER BY bs.correct_count DESC, bs.time_survived_ms DESC
      ) AS rn
    FROM bomb_sessions bs
    WHERE date_trunc('week', bs.played_at AT TIME ZONE 'Europe/Paris') =
          date_trunc('week', NOW() AT TIME ZONE 'Europe/Paris')
  )
  SELECT
    wb.user_id,
    u.username,
    wb.correct_count AS best_score,
    wb.time_survived_ms AS best_time_ms
  FROM week_best wb
  JOIN users u ON u.id = wb.user_id
  WHERE wb.rn = 1
  ORDER BY wb.correct_count DESC, wb.time_survived_ms DESC;
$$;

-- Questions aléatoires pour le mode bombe
CREATE OR REPLACE FUNCTION get_random_questions(p_limit INT DEFAULT 60)
RETURNS SETOF questions
LANGUAGE sql
STABLE SECURITY DEFINER
AS $$
  SELECT * FROM questions ORDER BY RANDOM() LIMIT p_limit;
$$;
