-- Migration 002: Full question results including players who didn't answer
-- Run this in Supabase SQL Editor

CREATE OR REPLACE FUNCTION get_full_question_results(p_question_id UUID)
RETURNS TABLE(
  user_id UUID,
  username TEXT,
  is_correct BOOLEAN,
  points_earned INT,
  invalidated BOOLEAN,
  answered BOOLEAN
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_question_date DATE;
  v_week_start DATE;
BEGIN
  SELECT date INTO v_question_date FROM questions WHERE id = p_question_id;

  -- Monday of the question's week (DOW: 0=Sun, 1=Mon, ..., 6=Sat)
  v_week_start := v_question_date - ((EXTRACT(DOW FROM v_question_date)::INT + 6) % 7);

  RETURN QUERY
  -- Players who answered
  SELECT
    ua.user_id,
    u.username,
    ua.is_correct,
    ua.points_earned,
    ua.invalidated,
    TRUE AS answered
  FROM user_answers ua
  JOIN users u ON u.id = ua.user_id
  WHERE ua.question_id = p_question_id

  UNION ALL

  -- Players active this week who did NOT answer this question
  SELECT
    u.id AS user_id,
    u.username,
    FALSE AS is_correct,
    0 AS points_earned,
    FALSE AS invalidated,
    FALSE AS answered
  FROM users u
  WHERE u.id NOT IN (
    SELECT ua2.user_id FROM user_answers ua2 WHERE ua2.question_id = p_question_id
  )
  AND u.id IN (
    SELECT DISTINCT ua3.user_id
    FROM user_answers ua3
    JOIN questions q ON q.id = ua3.question_id
    WHERE q.date >= v_week_start
      AND q.date <= v_question_date
  );
END;
$$;
