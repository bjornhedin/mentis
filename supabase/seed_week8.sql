-- Seed semaine 8 : 23 au 29 mars 2026
-- 4 questions photos : remplace [URL_AYA_NAKAMURA], [URL_MONT_RUSHMORE],
--                      [URL_KEANU_REEVES], [URL_VALENCE]
-- par les URLs de ton bucket Supabase Storage

INSERT INTO questions (id, question_text, answers, slot_type, date, image_url) VALUES

-- LUNDI 23 MARS
-- Matin : Cinéma
(gen_random_uuid(),
 'Quel acteur joue le rôle de Cooper dans le film Interstellar ?',
 '[{"index":0,"text":"Matt Damon","is_correct":false},{"index":1,"text":"Matthew McConaughey","is_correct":true},{"index":2,"text":"Tom Hardy","is_correct":false},{"index":3,"text":"Casey Affleck","is_correct":false}]',
 'morning', '2026-03-23', NULL),

-- Midi : Histoire
(gen_random_uuid(),
 'En quelle année les Ottomans ont-ils conquis Constantinople ?',
 '[{"index":0,"text":"1389","is_correct":false},{"index":1,"text":"1453","is_correct":true},{"index":2,"text":"1492","is_correct":false},{"index":3,"text":"1517","is_correct":false}]',
 'noon', '2026-03-23', NULL),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Quel est le nom de l''assassin principal dans Assassin''s Creed II ?',
 '[{"index":0,"text":"Altaïr","is_correct":false},{"index":1,"text":"Desmond Miles","is_correct":false},{"index":2,"text":"Connor Kenway","is_correct":false},{"index":3,"text":"Ezio Auditore","is_correct":true}]',
 'evening', '2026-03-23', NULL),

-- MARDI 24 MARS
-- Matin : Géographie
(gen_random_uuid(),
 'Quelle est la capitale du Maroc ?',
 '[{"index":0,"text":"Casablanca","is_correct":false},{"index":1,"text":"Marrakech","is_correct":false},{"index":2,"text":"Rabat","is_correct":true},{"index":3,"text":"Fès","is_correct":false}]',
 'morning', '2026-03-24', NULL),

-- Midi : Cinéma
(gen_random_uuid(),
 'Quel réalisateur est derrière Titanic, Avatar et Terminator ?',
 '[{"index":0,"text":"Steven Spielberg","is_correct":false},{"index":1,"text":"Ridley Scott","is_correct":false},{"index":2,"text":"Michael Bay","is_correct":false},{"index":3,"text":"James Cameron","is_correct":true}]',
 'noon', '2026-03-24', NULL),

-- Soir : 📸 Musique (Henri Salvador)
(gen_random_uuid(),
 'Qui est cet artiste ?',
 '[{"index":0,"text":"Gilbert Bécaud","is_correct":false},{"index":1,"text":"Claude Nougaro","is_correct":false},{"index":2,"text":"Henri Salvador","is_correct":true},{"index":3,"text":"Charles Aznavour","is_correct":false}]',
 'evening', '2026-03-24', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/Henri_Salvador_en_2006.jpg'),

-- MERCREDI 25 MARS
-- Matin : Sciences
(gen_random_uuid(),
 'Combien de dents de lait possède un enfant ?',
 '[{"index":0,"text":"16","is_correct":false},{"index":1,"text":"20","is_correct":true},{"index":2,"text":"24","is_correct":false},{"index":3,"text":"28","is_correct":false}]',
 'morning', '2026-03-25', NULL),

-- Midi : Sport
(gen_random_uuid(),
 'En quelle année est décédé le pilote de Formule 1 Ayrton Senna ?',
 '[{"index":0,"text":"1992","is_correct":false},{"index":1,"text":"1993","is_correct":false},{"index":2,"text":"1994","is_correct":true},{"index":3,"text":"1996","is_correct":false}]',
 'noon', '2026-03-25', NULL),

-- Soir : Géographie
(gen_random_uuid(),
 'Dans quel pays se trouve la cité de Petra, taillée dans la roche rose ?',
 '[{"index":0,"text":"Égypte","is_correct":false},{"index":1,"text":"Jordanie","is_correct":true},{"index":2,"text":"Israël","is_correct":false},{"index":3,"text":"Arabie Saoudite","is_correct":false}]',
 'evening', '2026-03-25', NULL),

-- JEUDI 26 MARS
-- Matin : Cinéma/Séries
(gen_random_uuid(),
 'Combien de saisons compte la série Game of Thrones ?',
 '[{"index":0,"text":"6","is_correct":false},{"index":1,"text":"7","is_correct":false},{"index":2,"text":"8","is_correct":true},{"index":3,"text":"9","is_correct":false}]',
 'morning', '2026-03-26', NULL),

-- Midi : Histoire
(gen_random_uuid(),
 'Quel président américain a été assassiné à Dallas en 1963 ?',
 '[{"index":0,"text":"Abraham Lincoln","is_correct":false},{"index":1,"text":"Franklin Roosevelt","is_correct":false},{"index":2,"text":"John F. Kennedy","is_correct":true},{"index":3,"text":"Ronald Reagan","is_correct":false}]',
 'noon', '2026-03-26', NULL),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Dans quel jeu incarne-t-on un Dragonborn dans une province nordique enneigée ?',
 '[{"index":0,"text":"The Witcher 3","is_correct":false},{"index":1,"text":"Dragon Age Inquisition","is_correct":false},{"index":2,"text":"The Elder Scrolls V: Skyrim","is_correct":true},{"index":3,"text":"Dragon''s Dogma","is_correct":false}]',
 'evening', '2026-03-26', NULL),

-- VENDREDI 27 MARS
-- Matin : Musique
(gen_random_uuid(),
 'Quel groupe de rock a sorti l''album "A Night at the Opera" en 1975 ?',
 '[{"index":0,"text":"Led Zeppelin","is_correct":false},{"index":1,"text":"The Rolling Stones","is_correct":false},{"index":2,"text":"Queen","is_correct":true},{"index":3,"text":"Pink Floyd","is_correct":false}]',
 'morning', '2026-03-27', NULL),

-- Midi : Géographie
(gen_random_uuid(),
 'Quel est le pays le plus peuplé du monde depuis 2023 ?',
 '[{"index":0,"text":"Chine","is_correct":false},{"index":1,"text":"Inde","is_correct":true},{"index":2,"text":"États-Unis","is_correct":false},{"index":3,"text":"Indonésie","is_correct":false}]',
 'noon', '2026-03-27', NULL),

-- Soir : 📸 Géographie (Mont Rushmore)
(gen_random_uuid(),
 'Dans quel État américain se trouve le Mont Rushmore ?',
 '[{"index":0,"text":"Montana","is_correct":false},{"index":1,"text":"Wyoming","is_correct":false},{"index":2,"text":"Dakota du Nord","is_correct":false},{"index":3,"text":"Dakota du Sud","is_correct":true}]',
 'evening', '2026-03-27', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/mont%20rushmore.jpg'),

-- SAMEDI 28 MARS
-- Matin : Sciences
(gen_random_uuid(),
 'Quelle est la température approximative à la surface du Soleil ?',
 '[{"index":0,"text":"3 200°C","is_correct":false},{"index":1,"text":"4 800°C","is_correct":false},{"index":2,"text":"5 500°C","is_correct":true},{"index":3,"text":"8 400°C","is_correct":false}]',
 'morning', '2026-03-28', NULL),

-- Midi : 📸 Cinéma (Keanu Reeves)
(gen_random_uuid(),
 'Qui est cet acteur ?',
 '[{"index":0,"text":"Tom Cruise","is_correct":false},{"index":1,"text":"Brad Pitt","is_correct":false},{"index":2,"text":"Keanu Reeves","is_correct":true},{"index":3,"text":"Leonardo DiCaprio","is_correct":false}]',
 'noon', '2026-03-28', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/reeve.jpg'),

-- Soir : Histoire
(gen_random_uuid(),
 'Qui a été le premier explorateur à atteindre le pôle Sud en 1911 ?',
 '[{"index":0,"text":"Robert Falcon Scott","is_correct":false},{"index":1,"text":"Richard Byrd","is_correct":false},{"index":2,"text":"Roald Amundsen","is_correct":true},{"index":3,"text":"Ernest Shackleton","is_correct":false}]',
 'evening', '2026-03-28', NULL),

-- DIMANCHE 29 MARS
-- Matin : Musique
(gen_random_uuid(),
 'Quel rappeur américain a sorti l''album "good kid, m.A.A.d city" en 2012 ?',
 '[{"index":0,"text":"Drake","is_correct":false},{"index":1,"text":"J. Cole","is_correct":false},{"index":2,"text":"Kendrick Lamar","is_correct":true},{"index":3,"text":"Travis Scott","is_correct":false}]',
 'morning', '2026-03-29', NULL),

-- Midi : 📸 Géographie (Cité des Arts et des Sciences - Valence)
(gen_random_uuid(),
 'Dans quelle ville espagnole se trouve ce monument ?',
 '[{"index":0,"text":"Barcelone","is_correct":false},{"index":1,"text":"Madrid","is_correct":false},{"index":2,"text":"Valence","is_correct":true},{"index":3,"text":"Séville","is_correct":false}]',
 'noon', '2026-03-29', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/valence.jpg'),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Quel studio a développé Red Dead Redemption 2 ?',
 '[{"index":0,"text":"Ubisoft","is_correct":false},{"index":1,"text":"EA Games","is_correct":false},{"index":2,"text":"Rockstar Games","is_correct":true},{"index":3,"text":"Activision","is_correct":false}]',
 'evening', '2026-03-29', NULL);
