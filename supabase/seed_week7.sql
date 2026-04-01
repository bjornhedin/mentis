-- Seed semaine 7 : 16 au 22 mars 2026
-- Remplace [BASE_URL] par l'URL de ton bucket Supabase Storage
-- Exemple : https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images
INSERT INTO questions (id, question_text, answers, slot_type, date, image_url) VALUES

-- LUNDI 16 MARS
-- Matin : Photo célébrité (acteur borat)
(gen_random_uuid(),
 'Quel est le vrai nom de l''acteur qui joue Borat ?',
 '[{"index":0,"text":"Will Ferrell","is_correct":false},{"index":1,"text":"Sacha Baron Cohen","is_correct":true},{"index":2,"text":"Adam Sandler","is_correct":false},{"index":3,"text":"Jim Carrey","is_correct":false}]',
 'morning', '2026-03-16', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/acteur%20borat.jpg'),

-- Midi : Géographie
(gen_random_uuid(),
 'Quelle est la distance Paris – Marseille en km ?',
 '[{"index":0,"text":"578 km","is_correct":false},{"index":1,"text":"635 km","is_correct":false},{"index":2,"text":"773 km","is_correct":true},{"index":3,"text":"890 km","is_correct":false}]',
 'noon', '2026-03-16', NULL),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Dans quel jeu vidéo incarne-t-on les personnages de Joel et Ellie ?',
 '[{"index":0,"text":"Red Dead Redemption","is_correct":false},{"index":1,"text":"Uncharted","is_correct":false},{"index":2,"text":"The Last of Us","is_correct":true},{"index":3,"text":"God of War","is_correct":false}]',
 'evening', '2026-03-16', NULL),

-- MARDI 17 MARS
-- Matin : Sciences
(gen_random_uuid(),
 'Quelle planète est surnommée la "planète rouge" ?',
 '[{"index":0,"text":"Jupiter","is_correct":false},{"index":1,"text":"Vénus","is_correct":false},{"index":2,"text":"Mars","is_correct":true},{"index":3,"text":"Saturne","is_correct":false}]',
 'morning', '2026-03-17', NULL),

-- Midi : Musique
(gen_random_uuid(),
 'En quelle année est sorti l''album "Back in Black" d''AC/DC ?',
 '[{"index":0,"text":"1976","is_correct":false},{"index":1,"text":"1980","is_correct":true},{"index":2,"text":"1983","is_correct":false},{"index":3,"text":"1987","is_correct":false}]',
 'noon', '2026-03-17', NULL),

-- Soir : Photo localisation (temple Cambodge)
(gen_random_uuid(),
 'Dans quel pays se trouve ce temple ?',
 '[{"index":0,"text":"Thaïlande","is_correct":false},{"index":1,"text":"Vietnam","is_correct":false},{"index":2,"text":"Cambodge","is_correct":true},{"index":3,"text":"Birmanie","is_correct":false}]',
 'evening', '2026-03-17', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/cambodge%20temple.jpg'),

-- MERCREDI 18 MARS
-- Matin : Sport
(gen_random_uuid(),
 'En quelle année Fabio Cannavaro a-t-il remporté le Ballon d''Or ?',
 '[{"index":0,"text":"2004","is_correct":false},{"index":1,"text":"2005","is_correct":false},{"index":2,"text":"2006","is_correct":true},{"index":3,"text":"2007","is_correct":false}]',
 'morning', '2026-03-18', NULL),

-- Midi : Histoire
(gen_random_uuid(),
 'Quel roi de France était surnommé le "Roi Soleil" ?',
 '[{"index":0,"text":"Louis XIII","is_correct":false},{"index":1,"text":"Louis XIV","is_correct":true},{"index":2,"text":"Louis XV","is_correct":false},{"index":3,"text":"Louis XVI","is_correct":false}]',
 'noon', '2026-03-18', NULL),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'En quelle année est sortie la NES (Nintendo) en France ?',
 '[{"index":0,"text":"1979","is_correct":false},{"index":1,"text":"1987","is_correct":true},{"index":2,"text":"1991","is_correct":false},{"index":3,"text":"1999","is_correct":false}]',
 'evening', '2026-03-18', NULL),

-- JEUDI 19 MARS
-- Matin : Photo célébrité (Julien Tanti)
(gen_random_uuid(),
 'Qui est cette personne ?',
 '[{"index":0,"text":"Nikola Lozina","is_correct":false},{"index":1,"text":"Kevin Guedj","is_correct":false},{"index":2,"text":"Julien Tanti","is_correct":true},{"index":3,"text":"Benjamin Samat","is_correct":false}]',
 'morning', '2026-03-19', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/Julien%20tanti.jpg'),

-- Midi : Cinéma/Séries
(gen_random_uuid(),
 'Dans quelle série joue Pedro Pascal en tant que chasseur de primes dans l''univers Star Wars ?',
 '[{"index":0,"text":"Andor","is_correct":false},{"index":1,"text":"Obi-Wan Kenobi","is_correct":false},{"index":2,"text":"The Book of Boba Fett","is_correct":false},{"index":3,"text":"The Mandalorian","is_correct":true}]',
 'noon', '2026-03-19', NULL),

-- Soir : Géographie
(gen_random_uuid(),
 'Quelle est la superficie approximative de la France métropolitaine ?',
 '[{"index":0,"text":"441 000 km²","is_correct":false},{"index":1,"text":"551 000 km²","is_correct":true},{"index":2,"text":"632 000 km²","is_correct":false},{"index":3,"text":"712 000 km²","is_correct":false}]',
 'evening', '2026-03-19', NULL),

-- VENDREDI 20 MARS
-- Matin : Sport
(gen_random_uuid(),
 'Quel pays a remporté la première Coupe du Monde de football en 1930 ?',
 '[{"index":0,"text":"Brésil","is_correct":false},{"index":1,"text":"Uruguay","is_correct":true},{"index":2,"text":"Argentine","is_correct":false},{"index":3,"text":"Italie","is_correct":false}]',
 'morning', '2026-03-20', NULL),

-- Midi : Sciences
(gen_random_uuid(),
 'Quelle est la distance moyenne entre la Terre et la Lune ?',
 '[{"index":0,"text":"150 000 km","is_correct":false},{"index":1,"text":"240 000 km","is_correct":false},{"index":2,"text":"384 000 km","is_correct":true},{"index":3,"text":"520 000 km","is_correct":false}]',
 'noon', '2026-03-20', NULL),

-- Soir : Histoire
(gen_random_uuid(),
 'Quel empire était gouverné par Gengis Khan ?',
 '[{"index":0,"text":"Empire ottoman","is_correct":false},{"index":1,"text":"Empire romain","is_correct":false},{"index":2,"text":"Empire perse","is_correct":false},{"index":3,"text":"Empire mongol","is_correct":true}]',
 'evening', '2026-03-20', NULL),

-- SAMEDI 21 MARS
-- Matin : Photo célébrité (Hulk)
(gen_random_uuid(),
 'Quel acteur joue Hulk dans les films Marvel ?',
 '[{"index":0,"text":"Eric Bana","is_correct":false},{"index":1,"text":"Edward Norton","is_correct":false},{"index":2,"text":"Mark Ruffalo","is_correct":true},{"index":3,"text":"Chris Evans","is_correct":false}]',
 'morning', '2026-03-21', NULL),

-- Midi : Photo localisation (pont Charles Prague)
(gen_random_uuid(),
 'Dans quelle ville se trouve ce pont ?',
 '[{"index":0,"text":"Budapest","is_correct":false},{"index":1,"text":"Vienne","is_correct":false},{"index":2,"text":"Prague","is_correct":true},{"index":3,"text":"Varsovie","is_correct":false}]',
 'noon', '2026-03-21', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/pont-charles-a-prague.jpg'),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Dans quel jeu vidéo le personnage de Master Chief est-il le héros principal ?',
 '[{"index":0,"text":"Gears of War","is_correct":false},{"index":1,"text":"Doom","is_correct":false},{"index":2,"text":"Halo","is_correct":true},{"index":3,"text":"Call of Duty","is_correct":false}]',
 'evening', '2026-03-21', NULL),

-- DIMANCHE 22 MARS
-- Matin : Cinéma/Séries
(gen_random_uuid(),
 'Dans quelle ville se déroule la série Peaky Blinders ?',
 '[{"index":0,"text":"Manchester","is_correct":false},{"index":1,"text":"Liverpool","is_correct":false},{"index":2,"text":"Glasgow","is_correct":false},{"index":3,"text":"Birmingham","is_correct":true}]',
 'morning', '2026-03-22', NULL),

-- Midi : Géographie
(gen_random_uuid(),
 'Quel club a remporté le plus de Ligues des Champions ?',
 '[{"index":0,"text":"FC Barcelone","is_correct":false},{"index":1,"text":"Bayern Munich","is_correct":false},{"index":2,"text":"AC Milan","is_correct":false},{"index":3,"text":"Real Madrid","is_correct":true}]',
 'noon', '2026-03-22', NULL),

-- Soir : Musique
(gen_random_uuid(),
 'En quelle année est sorti le premier album de Daft Punk, "Homework" ?',
 '[{"index":0,"text":"1994","is_correct":false},{"index":1,"text":"1997","is_correct":true},{"index":2,"text":"2000","is_correct":false},{"index":3,"text":"2003","is_correct":false}]',
 'evening', '2026-03-22', NULL);
