-- ============================================
-- Mentis - Questions Semaine 5 (2-8 mars 2026)
-- Difficulté : Matin = Facile | Midi = Moyen | Soir = Difficile
-- Exécuter dans l'éditeur SQL de Supabase
-- ============================================

-- JOUR 1 : 2 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quelle est la couleur du sang veineux ?',
  '[{"index": 0, "text": "Bleu vif", "is_correct": false}, {"index": 1, "text": "Rouge foncé", "is_correct": true}, {"index": 2, "text": "Violet", "is_correct": false}, {"index": 3, "text": "Rouge vif", "is_correct": false}]',
  'morning',
  '2026-03-02'
),
(
  'Quel pays a inventé la pizza ?',
  '[{"index": 0, "text": "Espagne", "is_correct": false}, {"index": 1, "text": "Grèce", "is_correct": false}, {"index": 2, "text": "France", "is_correct": false}, {"index": 3, "text": "Italie", "is_correct": true}]',
  'noon',
  '2026-03-02'
),
(
  'Quel est le nom du vaisseau spatial qui a emmené les premiers hommes sur la Lune ?',
  '[{"index": 0, "text": "Apollo 11", "is_correct": true}, {"index": 1, "text": "Apollo 13", "is_correct": false}, {"index": 2, "text": "Soyouz 1", "is_correct": false}, {"index": 3, "text": "Gemini 7", "is_correct": false}]',
  'evening',
  '2026-03-02'
);

-- JOUR 2 : 3 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien de couleurs composent un arc-en-ciel ?',
  '[{"index": 0, "text": "5", "is_correct": false}, {"index": 1, "text": "6", "is_correct": false}, {"index": 2, "text": "7", "is_correct": true}, {"index": 3, "text": "8", "is_correct": false}]',
  'morning',
  '2026-03-03'
),
(
  'Dans quel pays se trouve la Grande Muraille de Chine ?',
  '[{"index": 0, "text": "Japon", "is_correct": false}, {"index": 1, "text": "Corée du Sud", "is_correct": false}, {"index": 2, "text": "Chine", "is_correct": true}, {"index": 3, "text": "Mongolie", "is_correct": false}]',
  'noon',
  '2026-03-03'
),
(
  'Quel jeu vidéo a popularisé le genre "battle royale" sur PC en 2017 ?',
  '[{"index": 0, "text": "Fortnite", "is_correct": false}, {"index": 1, "text": "Apex Legends", "is_correct": false}, {"index": 2, "text": "PUBG", "is_correct": true}, {"index": 3, "text": "Warzone", "is_correct": false}]',
  'evening',
  '2026-03-03'
);

-- JOUR 3 : 4 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel est le continent le plus grand du monde ?',
  '[{"index": 0, "text": "Afrique", "is_correct": false}, {"index": 1, "text": "Amérique", "is_correct": false}, {"index": 2, "text": "Asie", "is_correct": true}, {"index": 3, "text": "Antarctique", "is_correct": false}]',
  'morning',
  '2026-03-04'
),
(
  'Combien de grammes pèse un œuf de poule en moyenne ?',
  '[{"index": 0, "text": "40 g", "is_correct": false}, {"index": 1, "text": "60 g", "is_correct": true}, {"index": 2, "text": "80 g", "is_correct": false}, {"index": 3, "text": "100 g", "is_correct": false}]',
  'noon',
  '2026-03-04'
),
(
  'Quel acteur joue Tony Stark dans les films Marvel ?',
  '[{"index": 0, "text": "Chris Evans", "is_correct": false}, {"index": 1, "text": "Chris Hemsworth", "is_correct": false}, {"index": 2, "text": "Mark Ruffalo", "is_correct": false}, {"index": 3, "text": "Robert Downey Jr.", "is_correct": true}]',
  'evening',
  '2026-03-04'
);

-- JOUR 4 : 5 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel est l''animal terrestre le plus lourd du monde ?',
  '[{"index": 0, "text": "Rhinocéros", "is_correct": false}, {"index": 1, "text": "Hippopotame", "is_correct": false}, {"index": 2, "text": "Éléphant d''Afrique", "is_correct": true}, {"index": 3, "text": "Girafe", "is_correct": false}]',
  'morning',
  '2026-03-05'
),
(
  'Quelle ville accueillera les Jeux Olympiques d''été en 2028 ?',
  '[{"index": 0, "text": "New York", "is_correct": false}, {"index": 1, "text": "Los Angeles", "is_correct": true}, {"index": 2, "text": "Chicago", "is_correct": false}, {"index": 3, "text": "Miami", "is_correct": false}]',
  'noon',
  '2026-03-05'
),
(
  'Quel est le seul pays au monde à avoir une frontière avec la France et l''Espagne ?',
  '[{"index": 0, "text": "Monaco", "is_correct": false}, {"index": 1, "text": "Belgique", "is_correct": false}, {"index": 2, "text": "Andorre", "is_correct": true}, {"index": 3, "text": "Luxembourg", "is_correct": false}]',
  'evening',
  '2026-03-05'
);

-- JOUR 5 : 6 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien de faces possède un dé classique ?',
  '[{"index": 0, "text": "4", "is_correct": false}, {"index": 1, "text": "6", "is_correct": true}, {"index": 2, "text": "8", "is_correct": false}, {"index": 3, "text": "12", "is_correct": false}]',
  'morning',
  '2026-03-06'
),
(
  'Quel est le surnom de la ville de New York ?',
  '[{"index": 0, "text": "La Ville Lumière", "is_correct": false}, {"index": 1, "text": "La Grande Pomme", "is_correct": true}, {"index": 2, "text": "La Ville qui ne dort jamais", "is_correct": false}, {"index": 3, "text": "La Cité des Anges", "is_correct": false}]',
  'noon',
  '2026-03-06'
),
(
  'Quel mathématicien a inventé le calcul infinitésimal au 17ème siècle (avec Leibniz) ?',
  '[{"index": 0, "text": "Descartes", "is_correct": false}, {"index": 1, "text": "Pascal", "is_correct": false}, {"index": 2, "text": "Isaac Newton", "is_correct": true}, {"index": 3, "text": "Euler", "is_correct": false}]',
  'evening',
  '2026-03-06'
);

-- JOUR 6 : 7 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'De quelle couleur est l''or pur ?',
  '[{"index": 0, "text": "Jaune pâle", "is_correct": false}, {"index": 1, "text": "Jaune vif", "is_correct": true}, {"index": 2, "text": "Blanc argenté", "is_correct": false}, {"index": 3, "text": "Orange", "is_correct": false}]',
  'morning',
  '2026-03-07'
),
(
  'Quelle série TV met en scène Walter White, un professeur de chimie devenu trafiquant ?',
  '[{"index": 0, "text": "Dexter", "is_correct": false}, {"index": 1, "text": "Breaking Bad", "is_correct": true}, {"index": 2, "text": "Ozark", "is_correct": false}, {"index": 3, "text": "Narcos", "is_correct": false}]',
  'noon',
  '2026-03-07'
),
(
  'Quel pays a développé le premier réseau de chemin de fer au monde ?',
  '[{"index": 0, "text": "France", "is_correct": false}, {"index": 1, "text": "États-Unis", "is_correct": false}, {"index": 2, "text": "Allemagne", "is_correct": false}, {"index": 3, "text": "Royaume-Uni", "is_correct": true}]',
  'evening',
  '2026-03-07'
);

-- JOUR 7 : 8 mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel est le fruit le plus consommé dans le monde ?',
  '[{"index": 0, "text": "Pomme", "is_correct": false}, {"index": 1, "text": "Orange", "is_correct": false}, {"index": 2, "text": "Banane", "is_correct": true}, {"index": 3, "text": "Raisin", "is_correct": false}]',
  'morning',
  '2026-03-08'
),
(
  'Quel studio a créé le jeu "The Last of Us" ?',
  '[{"index": 0, "text": "Rockstar Games", "is_correct": false}, {"index": 1, "text": "Naughty Dog", "is_correct": true}, {"index": 2, "text": "Santa Monica Studio", "is_correct": false}, {"index": 3, "text": "Insomniac Games", "is_correct": false}]',
  'noon',
  '2026-03-08'
),
(
  'Quelle est la monnaie officielle du Japon ?',
  '[{"index": 0, "text": "Yuan", "is_correct": false}, {"index": 1, "text": "Won", "is_correct": false}, {"index": 2, "text": "Yen", "is_correct": true}, {"index": 3, "text": "Baht", "is_correct": false}]',
  'evening',
  '2026-03-08'
);
