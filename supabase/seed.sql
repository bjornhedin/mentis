-- ============================================
-- QuizzFriends - Questions (7 jours)
-- Executer dans l'editeur SQL de Supabase
-- ============================================

-- JOUR 1 : 3 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien d''os possede le corps humain adulte ?',
  '[{"index": 0, "text": "186", "is_correct": false}, {"index": 1, "text": "206", "is_correct": true}, {"index": 2, "text": "226", "is_correct": false}, {"index": 3, "text": "256", "is_correct": false}]',
  'morning',
  '2026-02-03'
),
(
  'Quel pays a remporte la premiere Coupe du monde de football en 1930 ?',
  '[{"index": 0, "text": "Bresil", "is_correct": false}, {"index": 1, "text": "Argentine", "is_correct": false}, {"index": 2, "text": "Uruguay", "is_correct": true}, {"index": 3, "text": "Italie", "is_correct": false}]',
  'noon',
  '2026-02-03'
),
(
  'Quel est l''element chimique le plus abondant dans l''univers ?',
  '[{"index": 0, "text": "Oxygene", "is_correct": false}, {"index": 1, "text": "Helium", "is_correct": false}, {"index": 2, "text": "Carbone", "is_correct": false}, {"index": 3, "text": "Hydrogene", "is_correct": true}]',
  'evening',
  '2026-02-03'
);

-- JOUR 2 : 4 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quelle est la planete la plus chaude du systeme solaire ?',
  '[{"index": 0, "text": "Mercure", "is_correct": false}, {"index": 1, "text": "Venus", "is_correct": true}, {"index": 2, "text": "Mars", "is_correct": false}, {"index": 3, "text": "Jupiter", "is_correct": false}]',
  'morning',
  '2026-02-04'
),
(
  'Qui a peint la Joconde ?',
  '[{"index": 0, "text": "Michel-Ange", "is_correct": false}, {"index": 1, "text": "Raphael", "is_correct": false}, {"index": 2, "text": "Leonard de Vinci", "is_correct": true}, {"index": 3, "text": "Botticelli", "is_correct": false}]',
  'noon',
  '2026-02-04'
),
(
  'Quel est le fleuve le plus long du monde ?',
  '[{"index": 0, "text": "Amazone", "is_correct": false}, {"index": 1, "text": "Nil", "is_correct": true}, {"index": 2, "text": "Mississippi", "is_correct": false}, {"index": 3, "text": "Yangtse", "is_correct": false}]',
  'evening',
  '2026-02-04'
);

-- JOUR 3 : 5 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'En quelle annee est tombe le mur de Berlin ?',
  '[{"index": 0, "text": "1987", "is_correct": false}, {"index": 1, "text": "1988", "is_correct": false}, {"index": 2, "text": "1989", "is_correct": true}, {"index": 3, "text": "1991", "is_correct": false}]',
  'morning',
  '2026-02-05'
),
(
  'Quel animal peut dormir jusqu''a 22 heures par jour ?',
  '[{"index": 0, "text": "Chat", "is_correct": false}, {"index": 1, "text": "Paresseux", "is_correct": false}, {"index": 2, "text": "Koala", "is_correct": true}, {"index": 3, "text": "Tortue", "is_correct": false}]',
  'noon',
  '2026-02-05'
),
(
  'Combien de touches possede un piano standard ?',
  '[{"index": 0, "text": "76", "is_correct": false}, {"index": 1, "text": "82", "is_correct": false}, {"index": 2, "text": "88", "is_correct": true}, {"index": 3, "text": "92", "is_correct": false}]',
  'evening',
  '2026-02-05'
);

-- JOUR 4 : 6 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel pays est surnomme le Pays du Soleil Levant ?',
  '[{"index": 0, "text": "Chine", "is_correct": false}, {"index": 1, "text": "Coree du Sud", "is_correct": false}, {"index": 2, "text": "Japon", "is_correct": true}, {"index": 3, "text": "Thailande", "is_correct": false}]',
  'morning',
  '2026-02-06'
),
(
  'Quel est le plus petit pays du monde ?',
  '[{"index": 0, "text": "Monaco", "is_correct": false}, {"index": 1, "text": "Vatican", "is_correct": true}, {"index": 2, "text": "Malte", "is_correct": false}, {"index": 3, "text": "San Marin", "is_correct": false}]',
  'noon',
  '2026-02-06'
),
(
  'Combien de joueurs composent une equipe de rugby sur le terrain ?',
  '[{"index": 0, "text": "11", "is_correct": false}, {"index": 1, "text": "13", "is_correct": false}, {"index": 2, "text": "15", "is_correct": true}, {"index": 3, "text": "17", "is_correct": false}]',
  'evening',
  '2026-02-06'
);

-- JOUR 5 : 7 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quelle est la monnaie du Royaume-Uni ?',
  '[{"index": 0, "text": "Euro", "is_correct": false}, {"index": 1, "text": "Dollar", "is_correct": false}, {"index": 2, "text": "Livre sterling", "is_correct": true}, {"index": 3, "text": "Franc", "is_correct": false}]',
  'morning',
  '2026-02-07'
),
(
  'Quel gaz les plantes absorbent-elles principalement lors de la photosynthese ?',
  '[{"index": 0, "text": "Oxygene", "is_correct": false}, {"index": 1, "text": "Azote", "is_correct": false}, {"index": 2, "text": "Dioxyde de carbone", "is_correct": true}, {"index": 3, "text": "Hydrogene", "is_correct": false}]',
  'noon',
  '2026-02-07'
),
(
  'Quel film a remporte le premier Oscar du meilleur film en 1929 ?',
  '[{"index": 0, "text": "Les Ailes", "is_correct": true}, {"index": 1, "text": "Metropolis", "is_correct": false}, {"index": 2, "text": "Le Chanteur de jazz", "is_correct": false}, {"index": 3, "text": "Sunrise", "is_correct": false}]',
  'evening',
  '2026-02-07'
);

-- JOUR 6 : 8 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel est le metal le plus leger ?',
  '[{"index": 0, "text": "Aluminium", "is_correct": false}, {"index": 1, "text": "Lithium", "is_correct": true}, {"index": 2, "text": "Titane", "is_correct": false}, {"index": 3, "text": "Magnesium", "is_correct": false}]',
  'morning',
  '2026-02-08'
),
(
  'Dans quel pays se trouve le Machu Picchu ?',
  '[{"index": 0, "text": "Colombie", "is_correct": false}, {"index": 1, "text": "Bolivie", "is_correct": false}, {"index": 2, "text": "Perou", "is_correct": true}, {"index": 3, "text": "Equateur", "is_correct": false}]',
  'noon',
  '2026-02-08'
),
(
  'Combien de temps met la lumiere du Soleil pour atteindre la Terre ?',
  '[{"index": 0, "text": "1 minute", "is_correct": false}, {"index": 1, "text": "4 minutes", "is_correct": false}, {"index": 2, "text": "8 minutes", "is_correct": true}, {"index": 3, "text": "15 minutes", "is_correct": false}]',
  'evening',
  '2026-02-08'
);

-- JOUR 7 : 9 fevrier 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel est le plus grand desert du monde ?',
  '[{"index": 0, "text": "Sahara", "is_correct": false}, {"index": 1, "text": "Antarctique", "is_correct": true}, {"index": 2, "text": "Gobi", "is_correct": false}, {"index": 3, "text": "Arabie", "is_correct": false}]',
  'morning',
  '2026-02-09'
),
(
  'Quelle est la vitesse maximale d''un guepard ?',
  '[{"index": 0, "text": "90 km/h", "is_correct": false}, {"index": 1, "text": "100 km/h", "is_correct": false}, {"index": 2, "text": "112 km/h", "is_correct": true}, {"index": 3, "text": "130 km/h", "is_correct": false}]',
  'noon',
  '2026-02-09'
),
(
  'Qui a ecrit "Les Miserables" ?',
  '[{"index": 0, "text": "Emile Zola", "is_correct": false}, {"index": 1, "text": "Gustave Flaubert", "is_correct": false}, {"index": 2, "text": "Victor Hugo", "is_correct": true}, {"index": 3, "text": "Alexandre Dumas", "is_correct": false}]',
  'evening',
  '2026-02-09'
);
