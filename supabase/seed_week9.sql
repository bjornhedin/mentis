-- Seed semaine 9 : 30 mars au 5 avril 2026
INSERT INTO questions (id, question_text, answers, slot_type, date, image_url) VALUES

-- LUNDI 30 MARS
-- Matin : Sport
(gen_random_uuid(),
 'En quelle année Lewis Hamilton a-t-il remporté son premier titre de champion du monde de Formule 1 ?',
 '[{"index":0,"text":"2007","is_correct":false},{"index":1,"text":"2008","is_correct":true},{"index":2,"text":"2010","is_correct":false},{"index":3,"text":"2012","is_correct":false}]',
 'morning', '2026-03-30', NULL),

-- Midi : Cinéma
(gen_random_uuid(),
 'Quel acteur joue le rôle de Thanos dans les films Marvel ?',
 '[{"index":0,"text":"Jeff Bridges","is_correct":false},{"index":1,"text":"Josh Brolin","is_correct":true},{"index":2,"text":"Hugh Jackman","is_correct":false},{"index":3,"text":"Idris Elba","is_correct":false}]',
 'noon', '2026-03-30', NULL),

-- Soir : Musique
(gen_random_uuid(),
 'En quelle année est sorti l''album "The College Dropout" de Kanye West ?',
 '[{"index":0,"text":"2002","is_correct":false},{"index":1,"text":"2004","is_correct":true},{"index":2,"text":"2006","is_correct":false},{"index":3,"text":"2008","is_correct":false}]',
 'evening', '2026-03-30', NULL),

-- MARDI 31 MARS
-- Matin : Géographie
(gen_random_uuid(),
 'Quelle est la race de ce chien ?',
 '[{"index":0,"text":"Sheltie","is_correct":false},{"index":1,"text":"Spitz nain","is_correct":false},{"index":2,"text":"Beagle","is_correct":false},{"index":3,"text":"Corgi","is_correct":true}]',
 'morning', '2026-03-31', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/corgi.jpg'),

-- Midi : Histoire
(gen_random_uuid(),
 'Pendant combien d''années la reine Elizabeth II a-t-elle régné ?',
 '[{"index":0,"text":"55 ans","is_correct":false},{"index":1,"text":"63 ans","is_correct":false},{"index":2,"text":"70 ans","is_correct":true},{"index":3,"text":"76 ans","is_correct":false}]',
 'noon', '2026-03-31', NULL),

-- Soir : Jeux vidéos
(gen_random_uuid(),
 'Quel est le nom du grand antagoniste de la saga "The Legend of Zelda" ?',
 '[{"index":0,"text":"Vaati","is_correct":false},{"index":1,"text":"Zant","is_correct":false},{"index":2,"text":"Ghirahim","is_correct":false},{"index":3,"text":"Ganondorf","is_correct":true}]',
 'evening', '2026-03-31', NULL),

-- MERCREDI 1 AVRIL
-- Matin : Sciences
(gen_random_uuid(),
 'Quel est le gaz le plus abondant dans l''atmosphère terrestre ?',
 '[{"index":0,"text":"Oxygène","is_correct":false},{"index":1,"text":"Dioxyde de carbone","is_correct":false},{"index":2,"text":"Azote","is_correct":true},{"index":3,"text":"Argon","is_correct":false}]',
 'morning', '2026-04-01', NULL),

-- Midi : Sport
(gen_random_uuid(),
 'En quelle année Tiger Woods a-t-il remporté son premier Masters de golf ?',
 '[{"index":0,"text":"1995","is_correct":false},{"index":1,"text":"1997","is_correct":true},{"index":2,"text":"1999","is_correct":false},{"index":3,"text":"2001","is_correct":false}]',
 'noon', '2026-04-01', NULL),

-- Soir : Cinéma
(gen_random_uuid(),
 'Dans quel pays se trouve ce monument ?',
 '[{"index":0,"text":"France","is_correct":false},{"index":1,"text":"Autriche","is_correct":false},{"index":2,"text":"Allemagne","is_correct":true},{"index":3,"text":"Pologne","is_correct":false}]',
 'evening', '2026-04-01', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/monument-allemagne-tourisme.jpg'),

-- JEUDI 2 AVRIL
-- Matin : Musique
(gen_random_uuid(),
 'Quel groupe a sorti l''album "Nevermind" en 1991 ?',
 '[{"index":0,"text":"Pearl Jam","is_correct":false},{"index":1,"text":"Soundgarden","is_correct":false},{"index":2,"text":"Alice in Chains","is_correct":false},{"index":3,"text":"Nirvana","is_correct":true}]',
 'morning', '2026-04-02', NULL),

-- Midi : Géographie
(gen_random_uuid(),
 'Combien de pays composent actuellement l''Union européenne ?',
 '[{"index":0,"text":"25","is_correct":false},{"index":1,"text":"26","is_correct":false},{"index":2,"text":"27","is_correct":true},{"index":3,"text":"28","is_correct":false}]',
 'noon', '2026-04-02', NULL),

-- Soir : Histoire
(gen_random_uuid(),
 'Combien d''années a duré la Seconde Guerre mondiale ?',
 '[{"index":0,"text":"4 ans","is_correct":false},{"index":1,"text":"5 ans","is_correct":false},{"index":2,"text":"6 ans","is_correct":true},{"index":3,"text":"7 ans","is_correct":false}]',
 'evening', '2026-04-02', NULL),

-- VENDREDI 3 AVRIL
-- Matin : Animaux
(gen_random_uuid(),
 'Quelle est la durée de gestation de l''éléphant ?',
 '[{"index":0,"text":"9 mois","is_correct":false},{"index":1,"text":"14 mois","is_correct":false},{"index":2,"text":"18 mois","is_correct":false},{"index":3,"text":"22 mois","is_correct":true}]',
 'morning', '2026-04-03', NULL),

-- Midi : Cinéma/Séries
(gen_random_uuid(),
 'Quel acteur incarne le personnage de Rick Grimes dans The Walking Dead ?',
 '[{"index":0,"text":"Norman Reedus","is_correct":false},{"index":1,"text":"Andrew Lincoln","is_correct":true},{"index":2,"text":"Jon Bernthal","is_correct":false},{"index":3,"text":"Steven Yeun","is_correct":false}]',
 'noon', '2026-04-03', NULL),

-- Soir : Sport
(gen_random_uuid(),
 'Quel club français a remporté le plus de titres de champion de Ligue 1 ?',
 '[{"index":0,"text":"PSG","is_correct":true},{"index":1,"text":"Olympique de Marseille","is_correct":false},{"index":2,"text":"Olympique Lyonnais","is_correct":false},{"index":3,"text":"Saint-Étienne","is_correct":false}]',
 'evening', '2026-04-03', NULL),

-- SAMEDI 4 AVRIL
-- Matin : Musique
(gen_random_uuid(),
 'En quelle année les Beatles se sont-ils officiellement séparés ?',
 '[{"index":0,"text":"1968","is_correct":false},{"index":1,"text":"1969","is_correct":false},{"index":2,"text":"1970","is_correct":true},{"index":3,"text":"1972","is_correct":false}]',
 'morning', '2026-04-04', NULL),

-- Midi : Histoire
(gen_random_uuid(),
 'Quel roi a fondé l''Église anglicane pour pouvoir divorcer de sa femme ?',
 '[{"index":0,"text":"Henri VII","is_correct":false},{"index":1,"text":"Henri VIII","is_correct":true},{"index":2,"text":"Richard III","is_correct":false},{"index":3,"text":"Édouard VI","is_correct":false}]',
 'noon', '2026-04-04', NULL),

-- Soir : Géographie
(gen_random_uuid(),
 'Qui est cette actrice ?',
 '[{"index":0,"text":"Ana de Armas","is_correct":false},{"index":1,"text":"Florence Pugh","is_correct":false},{"index":2,"text":"Margaret Qualley","is_correct":true},{"index":3,"text":"Sydney Sweeney","is_correct":false}]',
 'evening', '2026-04-04', 'https://jpfjngocqdzersivodrv.supabase.co/storage/v1/object/public/question-images/magaret%20qualley.jpg'),

-- DIMANCHE 5 AVRIL
-- Matin : Sciences
(gen_random_uuid(),
 'En quelle année la pénicilline a-t-elle été découverte ?',
 '[{"index":0,"text":"1918","is_correct":false},{"index":1,"text":"1928","is_correct":true},{"index":2,"text":"1935","is_correct":false},{"index":3,"text":"1945","is_correct":false}]',
 'morning', '2026-04-05', NULL),

-- Midi : Animaux
(gen_random_uuid(),
 'À quelle vitesse approximative un faucon pèlerin peut-il piquer en chasse ?',
 '[{"index":0,"text":"150 km/h","is_correct":false},{"index":1,"text":"250 km/h","is_correct":false},{"index":2,"text":"320 km/h","is_correct":false},{"index":3,"text":"390 km/h","is_correct":true}]',
 'noon', '2026-04-05', NULL),

-- Soir : Sport
(gen_random_uuid(),
 'Quel pays a remporté la Coupe du Monde de rugby en 2023 ?',
 '[{"index":0,"text":"Nouvelle-Zélande","is_correct":false},{"index":1,"text":"Angleterre","is_correct":false},{"index":2,"text":"France","is_correct":false},{"index":3,"text":"Afrique du Sud","is_correct":true}]',
 'evening', '2026-04-05', NULL);
