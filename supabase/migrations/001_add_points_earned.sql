-- ============================================
-- Migration: Ajout colonne points_earned + mise à jour vue leaderboard
-- Exécuter dans l'éditeur SQL de Supabase
-- ============================================

-- 1. Ajouter la colonne points_earned à user_answers
ALTER TABLE user_answers
  ADD COLUMN points_earned INT NOT NULL DEFAULT 0;

-- 2. Backfill : calculer les points pour les réponses existantes
-- Formule : 100 + 100 × (1 - temps/120000)²
UPDATE user_answers
SET points_earned = CASE
  WHEN is_correct AND NOT invalidated THEN
    100 + ROUND(100 * POWER(1.0 - LEAST(response_time_ms, 120000)::numeric / 120000, 2))
  ELSE 0
END;

-- 3. Remplacer la vue leaderboard
DROP VIEW IF EXISTS leaderboard;
CREATE VIEW leaderboard AS
SELECT
  u.id AS user_id,
  u.username,
  COALESCE(SUM(ua.points_earned), 0) AS total_score,
  COALESCE(SUM(CASE WHEN ua.is_correct AND NOT ua.invalidated THEN 1 ELSE 0 END), 0) AS correct_count,
  COALESCE(SUM(CASE WHEN NOT ua.invalidated THEN 1 ELSE 0 END), 0) AS answered_count,
  COALESCE(SUM(CASE WHEN NOT ua.invalidated THEN ua.response_time_ms ELSE 0 END), 0) AS total_time_ms,
  CASE
    WHEN SUM(CASE WHEN NOT ua.invalidated THEN 1 ELSE 0 END) > 0
    THEN ROUND(SUM(CASE WHEN NOT ua.invalidated THEN ua.response_time_ms ELSE 0 END)::numeric / SUM(CASE WHEN NOT ua.invalidated THEN 1 ELSE 0 END))
    ELSE 0
  END AS avg_time_ms
FROM users u
LEFT JOIN user_answers ua ON ua.user_id = u.id
GROUP BY u.id, u.username;
