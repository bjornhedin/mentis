-- Seed semaine 6 : 9 au 15 mars 2026
-- Thèmes mélangés sur la semaine

INSERT INTO questions (id, question_text, answers, slot_type, date) VALUES

-- LUNDI 9 MARS
-- Matin : Sport
(gen_random_uuid(),
 'Quel est le plus grand gagnant de Grand Chelem au tennis de l''histoire ?',
 '[{"index":0,"text":"Roger Federer","is_correct":false},{"index":1,"text":"Rafael Nadal","is_correct":false},{"index":2,"text":"Novak Djokovic","is_correct":true},{"index":3,"text":"Pete Sampras","is_correct":false}]',
 'morning', '2026-03-09'),

-- Midi : Musique
(gen_random_uuid(),
 'À quel âge est décédé Michael Jackson ?',
 '[{"index":0,"text":"45 ans","is_correct":false},{"index":1,"text":"50 ans","is_correct":true},{"index":2,"text":"54 ans","is_correct":false},{"index":3,"text":"47 ans","is_correct":false}]',
 'noon', '2026-03-09'),

-- Soir : Sciences
(gen_random_uuid(),
 'Quelle est la vitesse de la lumière (en km/s) ?',
 '[{"index":0,"text":"150 000","is_correct":false},{"index":1,"text":"200 000","is_correct":false},{"index":2,"text":"300 000","is_correct":true},{"index":3,"text":"450 000","is_correct":false}]',
 'evening', '2026-03-09'),

-- MARDI 10 MARS
-- Matin : Géographie
(gen_random_uuid(),
 'Quelle est la capitale du Chili ?',
 '[{"index":0,"text":"Valparaíso","is_correct":false},{"index":1,"text":"Santiago","is_correct":true},{"index":2,"text":"Buenos Aires","is_correct":false},{"index":3,"text":"Lima","is_correct":false}]',
 'morning', '2026-03-10'),

-- Midi : Histoire
(gen_random_uuid(),
 'En quelle année a été signée la Déclaration des Droits de l''Homme en France ?',
 '[{"index":0,"text":"1776","is_correct":false},{"index":1,"text":"1789","is_correct":true},{"index":2,"text":"1804","is_correct":false},{"index":3,"text":"1815","is_correct":false}]',
 'noon', '2026-03-10'),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Quel est le GOTY 2023 ?',
 '[{"index":0,"text":"Starfield","is_correct":false},{"index":1,"text":"Baldur''s Gate 3","is_correct":true},{"index":2,"text":"Hogwarts Legacy","is_correct":false},{"index":3,"text":"Alan Wake 2","is_correct":false}]',
 'evening', '2026-03-10'),

-- MERCREDI 11 MARS
-- Matin : Cinéma/Séries
(gen_random_uuid(),
 'Combien de saisons compte la série Big Bang Theory ?',
 '[{"index":0,"text":"10","is_correct":false},{"index":1,"text":"11","is_correct":false},{"index":2,"text":"12","is_correct":true},{"index":3,"text":"14","is_correct":false}]',
 'morning', '2026-03-11'),

-- Midi : Sport
(gen_random_uuid(),
 'Quel est le sport national en Inde ?',
 '[{"index":0,"text":"Football","is_correct":false},{"index":1,"text":"Cricket","is_correct":true},{"index":2,"text":"Badminton","is_correct":false},{"index":3,"text":"Hockey sur gazon","is_correct":false}]',
 'noon', '2026-03-11'),

-- Soir : Géographie
(gen_random_uuid(),
 'Quelle est la distance entre Rouen et Bruxelles en km ?',
 '[{"index":0,"text":"180 km","is_correct":false},{"index":1,"text":"280 km","is_correct":false},{"index":2,"text":"350 km","is_correct":true},{"index":3,"text":"430 km","is_correct":false}]',
 'evening', '2026-03-11'),

-- JEUDI 12 MARS
-- Matin : Musique
(gen_random_uuid(),
 'En quelle année est sorti "Poker Face" de Lady Gaga ?',
 '[{"index":0,"text":"2006","is_correct":false},{"index":1,"text":"2007","is_correct":false},{"index":2,"text":"2008","is_correct":true},{"index":3,"text":"2010","is_correct":false}]',
 'morning', '2026-03-12'),

-- Midi : Histoire
(gen_random_uuid(),
 'En quelle année Napoléon Bonaparte a-t-il été exilé à Sainte-Hélène ?',
 '[{"index":0,"text":"1812","is_correct":false},{"index":1,"text":"1814","is_correct":false},{"index":2,"text":"1815","is_correct":true},{"index":3,"text":"1817","is_correct":false}]',
 'noon', '2026-03-12'),

-- Soir : Sciences
(gen_random_uuid(),
 'Combien d''os compte le corps humain adulte ?',
 '[{"index":0,"text":"186","is_correct":false},{"index":1,"text":"206","is_correct":true},{"index":2,"text":"224","is_correct":false},{"index":3,"text":"198","is_correct":false}]',
 'evening', '2026-03-12'),

-- VENDREDI 13 MARS
-- Matin : Jeux vidéos
(gen_random_uuid(),
 'En quelle année est sorti Mordekaiser sur League of Legends ?',
 '[{"index":0,"text":"2010","is_correct":true},{"index":1,"text":"2012","is_correct":false},{"index":2,"text":"2014","is_correct":false},{"index":3,"text":"2016","is_correct":false}]',
 'morning', '2026-03-13'),

-- Midi : Cinéma/Séries
(gen_random_uuid(),
 'Quelle est la note IMDB d''Intouchables (mars 2026) ?',
 '[{"index":0,"text":"7,9","is_correct":false},{"index":1,"text":"8,3","is_correct":false},{"index":2,"text":"8,5","is_correct":true},{"index":3,"text":"9,0","is_correct":false}]',
 'noon', '2026-03-13'),

-- Soir : Histoire
(gen_random_uuid(),
 'Qui était le premier homme à marcher sur la Lune ?',
 '[{"index":0,"text":"Buzz Aldrin","is_correct":false},{"index":1,"text":"Youri Gagarine","is_correct":false},{"index":2,"text":"Neil Armstrong","is_correct":true},{"index":3,"text":"John Glenn","is_correct":false}]',
 'evening', '2026-03-13'),

-- SAMEDI 14 MARS
-- Matin : Sport
(gen_random_uuid(),
 'Lors d''un match légendaire contre le VfL Wolfsburg, Robert Lewandowski a inscrit un quintuplé sans être titulaire. En combien de temps a-t-il accompli cet exploit ?',
 '[{"index":0,"text":"9 min","is_correct":true},{"index":1,"text":"12 min","is_correct":false},{"index":2,"text":"18 min","is_correct":false},{"index":3,"text":"30 min","is_correct":false}]',
 'morning', '2026-03-14'),

-- Midi : Géographie
(gen_random_uuid(),
 'Quel est le seul pays de cette liste à ne disposer d''aucune armée ni budget militaire ?',
 '[{"index":0,"text":"USA","is_correct":false},{"index":1,"text":"Croatie","is_correct":false},{"index":2,"text":"Monaco","is_correct":false},{"index":3,"text":"Costa Rica","is_correct":true}]',
 'noon', '2026-03-14'),

-- Soir : Musique
(gen_random_uuid(),
 'Quel est l''artiste le plus écouté en 2025 sur Spotify parmi ces 4 ?',
 '[{"index":0,"text":"Drake","is_correct":false},{"index":1,"text":"The Weeknd","is_correct":false},{"index":2,"text":"Bad Bunny","is_correct":true},{"index":3,"text":"Taylor Swift","is_correct":false}]',
 'evening', '2026-03-14'),

-- DIMANCHE 15 MARS
-- Matin : Sciences
(gen_random_uuid(),
 'Quel est l''élément chimique le plus abondant dans l''univers ?',
 '[{"index":0,"text":"Oxygène","is_correct":false},{"index":1,"text":"Carbone","is_correct":false},{"index":2,"text":"Hélium","is_correct":false},{"index":3,"text":"Hydrogène","is_correct":true}]',
 'morning', '2026-03-15'),

-- Midi : Jeux vidéos
(gen_random_uuid(),
 'Qu''est-ce que l''input lag ?',
 '[{"index":0,"text":"Le taux de rafraîchissement d''un écran","is_correct":false},{"index":1,"text":"Le délai entre une action et son affichage à l''écran","is_correct":true},{"index":2,"text":"La résolution maximale d''un moniteur","is_correct":false},{"index":3,"text":"La latence du réseau en ligne","is_correct":false}]',
 'noon', '2026-03-15'),

-- Soir : Cinéma/Séries
(gen_random_uuid(),
 'Qui est le réalisateur du film "The Odyssey" ?',
 '[{"index":0,"text":"Ridley Scott","is_correct":false},{"index":1,"text":"Christopher Nolan","is_correct":true},{"index":2,"text":"Denis Villeneuve","is_correct":false},{"index":3,"text":"James Cameron","is_correct":false}]',
 'evening', '2026-03-15');
