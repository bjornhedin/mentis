-- ============================================
-- Mentis - Questions Semaine 4 (23 fév - 1er mars 2026)
-- Difficulté : Matin = Facile | Midi = Moyen | Soir = Difficile
-- Exécuter dans l'éditeur SQL de Supabase
-- ============================================

-- JOUR 1 : 23 février 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien de planètes composent notre système solaire ?',
  '[{"index": 0, "text": "7", "is_correct": false}, {"index": 1, "text": "8", "is_correct": true}, {"index": 2, "text": "9", "is_correct": false}, {"index": 3, "text": "10", "is_correct": false}]',
  'morning',
  '2026-02-23'
),
(
  'En quelle année a été inaugurée la Tour Eiffel ?',
  '[{"index": 0, "text": "1885", "is_correct": false}, {"index": 1, "text": "1887", "is_correct": false}, {"index": 2, "text": "1889", "is_correct": true}, {"index": 3, "text": "1893", "is_correct": false}]',
  'noon',
  '2026-02-23'
),
(
  'Quelle est la capitale de la Nouvelle-Zélande ?',
  '[{"index": 0, "text": "Auckland", "is_correct": false}, {"index": 1, "text": "Christchurch", "is_correct": false}, {"index": 2, "text": "Wellington", "is_correct": true}, {"index": 3, "text": "Hamilton", "is_correct": false}]',
  'evening',
  '2026-02-23'
);

-- JOUR 2 : 24 février 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien de joueurs composent une équipe de volleyball sur le terrain ?',
  '[{"index": 0, "text": "5", "is_correct": false}, {"index": 1, "text": "6", "is_correct": true}, {"index": 2, "text": "7", "is_correct": false}, {"index": 3, "text": "9", "is_correct": false}]',
  'morning',
  '2026-02-24'
),
(
  'Qui a composé la célèbre Symphonie n°5 en ut mineur ?',
  '[{"index": 0, "text": "Mozart", "is_correct": false}, {"index": 1, "text": "Schubert", "is_correct": false}, {"index": 2, "text": "Haydn", "is_correct": false}, {"index": 3, "text": "Beethoven", "is_correct": true}]',
  'noon',
  '2026-02-24'
),
(
  'Que signifie l''acronyme HTML ?',
  '[{"index": 0, "text": "High Transfer Markup Language", "is_correct": false}, {"index": 1, "text": "HyperText Markup Language", "is_correct": true}, {"index": 2, "text": "HyperText Machine Learning", "is_correct": false}, {"index": 3, "text": "HomeTool Marking Language", "is_correct": false}]',
  'evening',
  '2026-02-24'
);

-- JOUR 3 : 25 février 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quelle est la capitale de l''Espagne ?',
  '[{"index": 0, "text": "Barcelone", "is_correct": false}, {"index": 1, "text": "Séville", "is_correct": false}, {"index": 2, "text": "Valence", "is_correct": false}, {"index": 3, "text": "Madrid", "is_correct": true}]',
  'morning',
  '2026-02-25'
),
(
  'Combien de dents possède un adulte avec ses dents de sagesse ?',
  '[{"index": 0, "text": "28", "is_correct": false}, {"index": 1, "text": "30", "is_correct": false}, {"index": 2, "text": "32", "is_correct": true}, {"index": 3, "text": "36", "is_correct": false}]',
  'noon',
  '2026-02-25'
),
(
  'Quel traité a officiellement mis fin à la Première Guerre mondiale en 1919 ?',
  '[{"index": 0, "text": "Traité de Paris", "is_correct": false}, {"index": 1, "text": "Traité de Versailles", "is_correct": true}, {"index": 2, "text": "Traité de Genève", "is_correct": false}, {"index": 3, "text": "Traité de Lausanne", "is_correct": false}]',
  'evening',
  '2026-02-25'
);

-- JOUR 4 : 26 février 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Qui a écrit la série de romans "Harry Potter" ?',
  '[{"index": 0, "text": "Stephen King", "is_correct": false}, {"index": 1, "text": "J.R.R. Tolkien", "is_correct": false}, {"index": 2, "text": "J.K. Rowling", "is_correct": true}, {"index": 3, "text": "George R.R. Martin", "is_correct": false}]',
  'morning',
  '2026-02-26'
),
(
  'Quel pays a remporté le plus de titres en Coupe du monde de football ?',
  '[{"index": 0, "text": "Allemagne", "is_correct": false}, {"index": 1, "text": "Argentine", "is_correct": false}, {"index": 2, "text": "Italie", "is_correct": false}, {"index": 3, "text": "Brésil", "is_correct": true}]',
  'noon',
  '2026-02-26'
),
(
  'Quel jeu de rôle japonais met en scène le personnage Cloud Strife ?',
  '[{"index": 0, "text": "Final Fantasy X", "is_correct": false}, {"index": 1, "text": "Final Fantasy VII", "is_correct": true}, {"index": 2, "text": "Kingdom Hearts", "is_correct": false}, {"index": 3, "text": "Dragon Quest XI", "is_correct": false}]',
  'evening',
  '2026-02-26'
);

-- JOUR 5 : 27 février 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien de chromosomes possède un être humain en bonne santé ?',
  '[{"index": 0, "text": "23", "is_correct": false}, {"index": 1, "text": "44", "is_correct": false}, {"index": 2, "text": "46", "is_correct": true}, {"index": 3, "text": "48", "is_correct": false}]',
  'morning',
  '2026-02-27'
),
(
  'Quel est le plus haut sommet du monde ?',
  '[{"index": 0, "text": "K2", "is_correct": false}, {"index": 1, "text": "Mont Blanc", "is_correct": false}, {"index": 2, "text": "Mont Everest", "is_correct": true}, {"index": 3, "text": "Kilimanjaro", "is_correct": false}]',
  'noon',
  '2026-02-27'
),
(
  'En quelle année l''entreprise Google a-t-elle été fondée ?',
  '[{"index": 0, "text": "1994", "is_correct": false}, {"index": 1, "text": "1996", "is_correct": false}, {"index": 2, "text": "1998", "is_correct": true}, {"index": 3, "text": "2000", "is_correct": false}]',
  'evening',
  '2026-02-27'
);

-- JOUR 6 : 28 février 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Quel artiste a peint la voûte de la Chapelle Sixtine ?',
  '[{"index": 0, "text": "Raphaël", "is_correct": false}, {"index": 1, "text": "Botticelli", "is_correct": false}, {"index": 2, "text": "Michel-Ange", "is_correct": true}, {"index": 3, "text": "Caravage", "is_correct": false}]',
  'morning',
  '2026-02-28'
),
(
  'Combien de secondes composent une heure ?',
  '[{"index": 0, "text": "600", "is_correct": false}, {"index": 1, "text": "1800", "is_correct": false}, {"index": 2, "text": "3600", "is_correct": true}, {"index": 3, "text": "7200", "is_correct": false}]',
  'noon',
  '2026-02-28'
),
(
  'Quel compositeur est mort à 35 ans après avoir composé plus de 600 œuvres ?',
  '[{"index": 0, "text": "Schubert", "is_correct": false}, {"index": 1, "text": "Chopin", "is_correct": false}, {"index": 2, "text": "Mozart", "is_correct": true}, {"index": 3, "text": "Liszt", "is_correct": false}]',
  'evening',
  '2026-02-28'
);

-- JOUR 7 : 1er mars 2026
INSERT INTO questions (question_text, answers, slot_type, date) VALUES
(
  'Combien de points vaut un essai au rugby ?',
  '[{"index": 0, "text": "3", "is_correct": false}, {"index": 1, "text": "4", "is_correct": false}, {"index": 2, "text": "5", "is_correct": true}, {"index": 3, "text": "7", "is_correct": false}]',
  'morning',
  '2026-03-01'
),
(
  'Qui a écrit "Le Seigneur des Anneaux" ?',
  '[{"index": 0, "text": "C.S. Lewis", "is_correct": false}, {"index": 1, "text": "J.K. Rowling", "is_correct": false}, {"index": 2, "text": "J.R.R. Tolkien", "is_correct": true}, {"index": 3, "text": "George R.R. Martin", "is_correct": false}]',
  'noon',
  '2026-03-01'
),
(
  'Quel pharaon a ordonné la construction de la Grande Pyramide de Gizeh ?',
  '[{"index": 0, "text": "Ramsès II", "is_correct": false}, {"index": 1, "text": "Toutânkhamon", "is_correct": false}, {"index": 2, "text": "Khéops", "is_correct": true}, {"index": 3, "text": "Akhenaton", "is_correct": false}]',
  'evening',
  '2026-03-01'
);
