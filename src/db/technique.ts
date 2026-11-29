/**
 * Fiches techniques des exercices de départ : muscles travaillés, exécution et erreurs fréquentes.
 * Repères généraux, à adapter à sa morphologie ; en cas de douleur, arrêter et demander conseil.
 */
export interface Technique {
  muscles: string
  steps: string[]
  mistakes: string[]
}

export const TECHNIQUES: Record<string, Technique> = {
  // ---------- Pectoraux ----------
  'developpe-couche': {
    muscles: 'Pectoraux, avant des épaules, triceps',
    steps: [
      'Allongé, yeux sous la barre, pieds bien à plat. Serre les omoplates et garde une légère cambrure.',
      'Mains un peu plus larges que les épaules. Descends la barre en contrôle jusqu’au bas des pectoraux.',
      'Pousse en expirant jusqu’aux bras tendus, coudes à environ 45° du corps.',
    ],
    mistakes: ['Faire rebondir la barre sur la poitrine.', 'Décoller les fesses du banc ou ouvrir les coudes à 90°.'],
  },
  'developpe-incline': {
    muscles: 'Haut des pectoraux, avant des épaules, triceps',
    steps: [
      'Banc incliné à 30–45°. Omoplates serrées, pieds au sol.',
      'Descends la barre vers le haut de la poitrine, sous les clavicules.',
      'Pousse vers le haut en gardant les coudes légèrement rentrés.',
    ],
    mistakes: ['Banc trop incliné (le travail passe sur les épaules).', 'Descendre la barre vers le cou.'],
  },
  'developpe-couche-halteres': {
    muscles: 'Pectoraux, avant des épaules, triceps',
    steps: [
      'Allongé, un haltère dans chaque main au-dessus de la poitrine, omoplates serrées.',
      'Descends les haltères sur les côtés de la poitrine, avant-bras verticaux.',
      'Pousse en rapprochant légèrement les haltères en haut, sans les cogner.',
    ],
    mistakes: ['Descendre trop bas et forcer sur l’épaule.', 'Laisser les poignets se casser vers l’arrière.'],
  },
  'developpe-incline-halteres': {
    muscles: 'Haut des pectoraux, avant des épaules, triceps',
    steps: [
      'Banc incliné à 30–45°, haltères au niveau du haut de la poitrine.',
      'Pousse vers le haut en arc de cercle, haltères qui se rapprochent.',
      'Redescends lentement jusqu’à sentir l’étirement des pectoraux.',
    ],
    mistakes: ['Banc trop redressé.', 'Coudes complètement ouverts à 90°.'],
  },
  'ecarte-halteres': {
    muscles: 'Pectoraux',
    steps: [
      'Allongé, haltères au-dessus de la poitrine, coudes légèrement fléchis.',
      'Ouvre les bras en arc de cercle jusqu’à un étirement confortable des pectoraux.',
      'Referme en « serrant » la poitrine, comme pour enlacer un arbre.',
    ],
    mistakes: ['Prendre trop lourd et plier les bras (ça devient un développé).', 'Descendre trop bas.'],
  },
  'ecarte-poulie': {
    muscles: 'Pectoraux',
    steps: [
      'Poignées des poulies hautes en main, un pied en avant, buste légèrement penché.',
      'Coudes un peu fléchis, ramène les mains devant toi vers le bas en arc de cercle.',
      'Marque une seconde mains rapprochées, puis reviens lentement.',
    ],
    mistakes: ['Utiliser l’élan du corps.', 'Changer l’angle des coudes pendant le mouvement.'],
  },
  'pec-deck': {
    muscles: 'Pectoraux',
    steps: [
      'Règle le siège pour avoir les poignées à hauteur de poitrine, dos collé au dossier.',
      'Rapproche les bras devant toi en serrant les pectoraux.',
      'Reviens lentement jusqu’à un étirement confortable.',
    ],
    mistakes: ['Siège trop haut ou trop bas.', 'Laisser les poids claquer en revenant.'],
  },
  dips: {
    muscles: 'Pectoraux, triceps, avant des épaules',
    steps: [
      'En appui bras tendus sur les barres, épaules basses, buste légèrement penché en avant.',
      'Descends en fléchissant les coudes jusqu’à ce que les bras soient parallèles au sol.',
      'Remonte en poussant jusqu’aux bras tendus.',
    ],
    mistakes: ['Descendre trop bas (épaules en danger).', 'Hausser les épaules vers les oreilles.'],
  },
  pompes: {
    muscles: 'Pectoraux, triceps, avant des épaules, gainage',
    steps: [
      'Mains un peu plus larges que les épaules, corps aligné de la tête aux talons.',
      'Descends la poitrine près du sol, coudes à environ 45° du corps.',
      'Pousse jusqu’aux bras tendus sans casser l’alignement.',
    ],
    mistakes: ['Laisser tomber les hanches ou lever les fesses.', 'Faire des demi-répétitions.'],
  },

  // ---------- Dos ----------
  tractions: {
    muscles: 'Grand dorsal, biceps, milieu du dos',
    steps: [
      'Suspendu, mains en pronation un peu plus larges que les épaules.',
      'Tire les épaules vers le bas puis monte jusqu’à avoir le menton au-dessus de la barre.',
      'Redescends en contrôle jusqu’aux bras presque tendus.',
    ],
    mistakes: ['Balancer les jambes pour monter.', 'Ne pas redescendre complètement.'],
  },
  'tirage-vertical': {
    muscles: 'Grand dorsal, biceps',
    steps: [
      'Assis, cuisses bloquées, barre prise un peu plus large que les épaules.',
      'Buste légèrement incliné, tire la barre vers le haut de la poitrine en abaissant les coudes.',
      'Remonte lentement jusqu’aux bras tendus.',
    ],
    mistakes: ['Tirer derrière la nuque.', 'Se pencher en arrière pour s’aider.'],
  },
  'rowing-barre': {
    muscles: 'Milieu du dos, grand dorsal, arrière des épaules, biceps',
    steps: [
      'Debout, genoux fléchis, buste penché vers l’avant à environ 45°, dos bien droit.',
      'Tire la barre vers le nombril en serrant les omoplates.',
      'Redescends en contrôle sans arrondir le dos.',
    ],
    mistakes: ['Arrondir le bas du dos.', 'Se redresser à chaque répétition pour tricher.'],
  },
  'rowing-haltere': {
    muscles: 'Grand dorsal, milieu du dos, biceps',
    steps: [
      'Une main et un genou en appui sur un banc, dos plat.',
      'Tire l’haltère vers la hanche en gardant le coude près du corps.',
      'Redescends jusqu’au bras tendu en sentant l’étirement du dos.',
    ],
    mistakes: ['Tourner le buste pour monter la charge.', 'Tirer vers l’épaule au lieu de la hanche.'],
  },
  'tirage-horizontal': {
    muscles: 'Milieu du dos, grand dorsal, biceps',
    steps: [
      'Assis, pieds calés, dos droit, poignée en main bras tendus.',
      'Tire la poignée vers le ventre en serrant les omoplates.',
      'Reviens lentement en laissant les épaules s’avancer légèrement.',
    ],
    mistakes: ['Se balancer d’avant en arrière.', 'Arrondir le dos en fin de mouvement.'],
  },
  'souleve-de-terre': {
    muscles: 'Arrière des cuisses, fessiers, bas du dos, tout le dos',
    steps: [
      'Pieds largeur de hanches, barre au-dessus du milieu des pieds, mains juste à l’extérieur des jambes.',
      'Dos plat, poitrine sortie : pousse dans le sol et monte la barre le long des jambes.',
      'Termine debout, hanches tendues, puis redescends la barre en contrôle.',
    ],
    mistakes: ['Arrondir le dos.', 'Éloigner la barre des jambes.'],
  },
  'pull-over': {
    muscles: 'Grand dorsal, pectoraux',
    steps: [
      'Allongé sur un banc, un haltère tenu à deux mains au-dessus de la poitrine.',
      'Bras légèrement fléchis, descends l’haltère derrière la tête en arc de cercle.',
      'Ramène-le au-dessus de la poitrine en contractant le dos et les pectoraux.',
    ],
    mistakes: ['Plier et tendre les bras pendant le mouvement.', 'Descendre trop loin.'],
  },
  shrugs: {
    muscles: 'Trapèzes',
    steps: [
      'Debout, barre ou haltères en main, bras tendus le long du corps.',
      'Monte les épaules droit vers les oreilles.',
      'Marque une seconde en haut, puis redescends lentement.',
    ],
    mistakes: ['Faire rouler les épaules.', 'Plier les coudes pour s’aider.'],
  },

  // ---------- Épaules ----------
  'developpe-militaire': {
    muscles: 'Épaules, triceps, haut des pectoraux',
    steps: [
      'Debout, barre sur le haut de la poitrine, mains un peu plus larges que les épaules.',
      'Serre les fessiers et les abdos, pousse la barre au-dessus de la tête en passant la tête en arrière puis en avant.',
      'Redescends jusqu’au haut de la poitrine en contrôle.',
    ],
    mistakes: ['Se cambrer fortement.', 'Pousser la barre devant soi au lieu de verticalement.'],
  },
  'developpe-halteres-assis': {
    muscles: 'Épaules, triceps',
    steps: [
      'Assis, dos contre le dossier, haltères à hauteur d’oreilles.',
      'Pousse les haltères au-dessus de la tête sans les cogner.',
      'Redescends jusqu’à hauteur d’oreilles.',
    ],
    mistakes: ['Décoller le dos du dossier.', 'Descendre trop bas sans contrôle.'],
  },
  'elevations-laterales': {
    muscles: 'Côté des épaules',
    steps: [
      'Debout, un haltère dans chaque main, coudes légèrement fléchis.',
      'Monte les bras sur les côtés jusqu’à hauteur d’épaules.',
      'Redescends lentement, sans laisser tomber.',
    ],
    mistakes: ['Prendre trop lourd et donner de l’élan.', 'Monter au-dessus des épaules en haussant les trapèzes.'],
  },
  'elevations-frontales': {
    muscles: 'Avant des épaules',
    steps: [
      'Debout, haltères devant les cuisses, bras presque tendus.',
      'Monte les bras devant toi jusqu’à hauteur d’épaules.',
      'Redescends lentement.',
    ],
    mistakes: ['Se balancer vers l’arrière.', 'Monter trop haut.'],
  },
  oiseau: {
    muscles: 'Arrière des épaules, haut du dos',
    steps: [
      'Buste penché vers l’avant presque à l’horizontale, dos plat, haltères sous la poitrine.',
      'Ouvre les bras sur les côtés, coudes légèrement fléchis.',
      'Redescends en contrôle.',
    ],
    mistakes: ['Se redresser pendant le mouvement.', 'Serrer les omoplates au lieu de travailler l’arrière des épaules.'],
  },
  'face-pull': {
    muscles: 'Arrière des épaules, haut du dos',
    steps: [
      'Corde à la poulie haute, prise en main pouces vers l’arrière.',
      'Tire la corde vers le visage en écartant les mains, coudes hauts.',
      'Marque une pause puis reviens lentement.',
    ],
    mistakes: ['Tirer vers le cou ou la poitrine.', 'Prendre trop lourd et se pencher en arrière.'],
  },

  // ---------- Biceps ----------
  'curl-biceps': {
    muscles: 'Biceps',
    steps: [
      'Debout, barre en supination, coudes collés au corps.',
      'Monte la barre en fléchissant les coudes, sans bouger les épaules.',
      'Redescends lentement jusqu’aux bras tendus.',
    ],
    mistakes: ['Balancer le buste.', 'Avancer les coudes en montant.'],
  },
  'curl-halteres': {
    muscles: 'Biceps',
    steps: [
      'Debout ou assis, haltères le long du corps, paumes vers l’avant.',
      'Monte en fléchissant les coudes, en gardant les coudes fixes.',
      'Redescends lentement jusqu’aux bras tendus.',
    ],
    mistakes: ['Utiliser l’élan.', 'Ne pas descendre jusqu’en bas.'],
  },
  'curl-marteau': {
    muscles: 'Biceps, brachial, avant-bras',
    steps: [
      'Haltères le long du corps, paumes face à face (prise marteau).',
      'Monte en gardant les poignets neutres et les coudes collés.',
      'Redescends lentement.',
    ],
    mistakes: ['Tourner les poignets.', 'Balancer le buste.'],
  },
  'curl-pupitre': {
    muscles: 'Biceps',
    steps: [
      'Bras posés sur le pupitre, aisselles calées contre le haut.',
      'Monte la barre ou les haltères en fléchissant les coudes.',
      'Redescends lentement sans tendre brutalement les bras.',
    ],
    mistakes: ['Décoller les bras du pupitre.', 'Laisser tomber la charge en bas (risque pour le coude).'],
  },
  'curl-poulie': {
    muscles: 'Biceps',
    steps: [
      'Face à la poulie basse, barre en supination, coudes collés au corps.',
      'Monte la barre vers les épaules.',
      'Redescends en contrôle en gardant la tension.',
    ],
    mistakes: ['Se pencher en arrière.', 'Avancer les coudes.'],
  },

  // ---------- Triceps ----------
  'extension-triceps': {
    muscles: 'Triceps',
    steps: [
      'Face à la poulie haute, barre ou corde en main, coudes collés au corps.',
      'Pousse vers le bas jusqu’aux bras tendus.',
      'Remonte lentement jusqu’à ce que les avant-bras soient à l’horizontale.',
    ],
    mistakes: ['Décoller les coudes du corps.', 'Se pencher sur la charge pour pousser avec le poids du corps.'],
  },
  'barre-au-front': {
    muscles: 'Triceps',
    steps: [
      'Allongé, barre au-dessus du visage, bras tendus, prise serrée.',
      'Fléchis seulement les coudes pour descendre la barre vers le front.',
      'Tends les bras pour revenir en haut.',
    ],
    mistakes: ['Écarter les coudes.', 'Bouger les bras au lieu des avant-bras.'],
  },
  'extension-nuque': {
    muscles: 'Triceps',
    steps: [
      'Assis ou debout, un haltère tenu à deux mains au-dessus de la tête.',
      'Descends l’haltère derrière la nuque en fléchissant les coudes.',
      'Remonte jusqu’aux bras tendus.',
    ],
    mistakes: ['Écarter les coudes.', 'Se cambrer.'],
  },
  'developpe-prise-serree': {
    muscles: 'Triceps, pectoraux',
    steps: [
      'Comme au développé couché, mais mains à largeur d’épaules.',
      'Descends la barre vers le bas des pectoraux, coudes près du corps.',
      'Pousse jusqu’aux bras tendus.',
    ],
    mistakes: ['Mains trop serrées (poignets en souffrance).', 'Ouvrir les coudes.'],
  },
  'dips-bancs': {
    muscles: 'Triceps',
    steps: [
      'Mains sur le bord d’un banc derrière toi, jambes devant.',
      'Descends en fléchissant les coudes, dos proche du banc.',
      'Remonte en poussant jusqu’aux bras tendus.',
    ],
    mistakes: ['Descendre trop bas.', 'Éloigner le dos du banc.'],
  },

  // ---------- Jambes ----------
  squat: {
    muscles: 'Cuisses, fessiers',
    steps: [
      'Barre sur le haut du dos, pieds largeur d’épaules, pointes légèrement ouvertes.',
      'Descends en poussant les hanches en arrière et les genoux dans l’axe des pieds, dos droit.',
      'Remonte en poussant dans tout le pied jusqu’à être debout.',
    ],
    mistakes: ['Genoux qui rentrent vers l’intérieur.', 'Talons qui décollent ou dos qui s’arrondit.'],
  },
  'presse-cuisses': {
    muscles: 'Cuisses, fessiers',
    steps: [
      'Dos et bassin collés au dossier, pieds largeur de hanches au milieu de la plateforme.',
      'Descends en fléchissant les genoux jusqu’à environ 90°.',
      'Pousse sans verrouiller complètement les genoux en haut.',
    ],
    mistakes: ['Décoller le bas du dos en bas du mouvement.', 'Verrouiller les genoux d’un coup en haut.'],
  },
  fentes: {
    muscles: 'Cuisses, fessiers',
    steps: [
      'Debout, fais un grand pas en avant.',
      'Descends jusqu’à ce que le genou arrière frôle le sol, buste droit.',
      'Pousse sur la jambe avant pour revenir. Alterne les jambes.',
    ],
    mistakes: ['Pas trop court (le genou avant dépasse beaucoup).', 'Genou avant qui rentre vers l’intérieur.'],
  },
  'souleve-de-terre-roumain': {
    muscles: 'Arrière des cuisses, fessiers, bas du dos',
    steps: [
      'Debout, barre en main, genoux légèrement fléchis.',
      'Pousse les hanches en arrière en descendant la barre le long des cuisses, dos plat.',
      'Arrête-toi quand l’arrière des cuisses est bien étiré, puis remonte en poussant les hanches vers l’avant.',
    ],
    mistakes: ['Arrondir le dos.', 'Plier les genoux comme un squat.'],
  },
  'leg-extension': {
    muscles: 'Avant des cuisses',
    steps: [
      'Assis, genoux alignés avec l’axe de la machine, boudin sur le bas des tibias.',
      'Tends les jambes jusqu’en haut et serre les cuisses une seconde.',
      'Redescends lentement.',
    ],
    mistakes: ['Donner un coup pour monter.', 'Décoller les fesses du siège.'],
  },
  'leg-curl': {
    muscles: 'Arrière des cuisses',
    steps: [
      'Règle la machine pour aligner les genoux avec son axe, boudin au-dessus des talons.',
      'Ramène les talons vers les fesses en fléchissant les genoux.',
      'Reviens lentement.',
    ],
    mistakes: ['Décoller les hanches.', 'Aller trop vite en revenant.'],
  },
  'hip-thrust': {
    muscles: 'Fessiers, arrière des cuisses',
    steps: [
      'Haut du dos contre un banc, barre sur les hanches (avec une protection), pieds à plat.',
      'Pousse les hanches vers le haut jusqu’à ce que le corps soit aligné des épaules aux genoux.',
      'Serre les fessiers en haut, puis redescends.',
    ],
    mistakes: ['Se cambrer au lieu de monter avec les fessiers.', 'Pieds trop loin ou trop près.'],
  },
  'mollets-debout': {
    muscles: 'Mollets',
    steps: [
      'Avant des pieds sur une marche, talons dans le vide, jambes tendues.',
      'Monte le plus haut possible sur la pointe des pieds.',
      'Redescends lentement jusqu’à bien étirer les mollets.',
    ],
    mistakes: ['Faire des rebonds.', 'Mouvement trop court.'],
  },
  'mollets-assis': {
    muscles: 'Mollets (soléaire)',
    steps: [
      'Assis, genoux sous le boudin, avant des pieds sur la plateforme.',
      'Monte sur la pointe des pieds.',
      'Redescends lentement en étirant.',
    ],
    mistakes: ['Rebondir en bas.', 'Amplitude trop courte.'],
  },
  chaise: {
    muscles: 'Cuisses',
    steps: [
      'Dos contre un mur, descends jusqu’à avoir les cuisses parallèles au sol.',
      'Genoux au-dessus des chevilles, bras le long du corps ou croisés.',
      'Tiens la position en respirant normalement.',
    ],
    mistakes: ['Mettre les mains sur les cuisses.', 'Genoux qui dépassent loin devant les pieds.'],
  },

  // ---------- Abdos ----------
  crunch: {
    muscles: 'Abdominaux',
    steps: [
      'Allongé, genoux fléchis, mains aux tempes ou croisées sur la poitrine.',
      'Enroule le haut du dos en rapprochant les côtes du bassin.',
      'Redescends lentement sans reposer complètement la tête.',
    ],
    mistakes: ['Tirer sur la nuque avec les mains.', 'Monter avec l’élan.'],
  },
  'crunch-poulie': {
    muscles: 'Abdominaux',
    steps: [
      'À genoux face à la poulie haute, corde tenue près du visage.',
      'Enroule le buste vers le bas en rapprochant les coudes des genoux.',
      'Reviens lentement.',
    ],
    mistakes: ['Tirer avec les bras.', 'Bouger les hanches au lieu d’enrouler le dos.'],
  },
  'releves-jambes': {
    muscles: 'Abdominaux (surtout le bas)',
    steps: [
      'Suspendu à une barre ou allongé, jambes tendues ou fléchies.',
      'Monte les jambes en enroulant le bassin vers l’avant.',
      'Redescends lentement sans te balancer.',
    ],
    mistakes: ['Se balancer.', 'Monter seulement les jambes sans enrouler le bassin.'],
  },
  'roue-abdominale': {
    muscles: 'Abdominaux, gainage',
    steps: [
      'À genoux, mains sur la roue sous les épaules.',
      'Roule vers l’avant en gardant le dos plat et les abdos serrés.',
      'Reviens en contractant les abdos.',
    ],
    mistakes: ['Laisser le bas du dos se creuser.', 'Aller trop loin trop tôt.'],
  },
  gainage: {
    muscles: 'Abdominaux, tout le tronc',
    steps: [
      'Sur les avant-bras et la pointe des pieds, coudes sous les épaules.',
      'Corps aligné de la tête aux talons, abdos et fessiers serrés.',
      'Tiens la position en respirant normalement.',
    ],
    mistakes: ['Fesses trop hautes.', 'Bas du dos qui s’affaisse.'],
  },
  'gainage-lateral': {
    muscles: 'Obliques, tout le tronc',
    steps: [
      'Sur le côté, en appui sur un avant-bras, coude sous l’épaule, pieds superposés.',
      'Monte les hanches pour aligner le corps.',
      'Tiens la position, puis change de côté.',
    ],
    mistakes: ['Hanches qui tombent.', 'Corps qui bascule vers l’avant.'],
  },

  // ---------- Cardio ----------
  tapis: {
    muscles: 'Cardio, jambes',
    steps: [
      'Commence par 3 à 5 minutes à allure facile pour t’échauffer.',
      'Garde le buste droit, regarde devant toi, bras détendus.',
      'Termine par quelques minutes plus lentes pour récupérer.',
    ],
    mistakes: ['Se tenir aux barres.', 'Inclinaison ou vitesse trop élevées d’entrée.'],
  },
  velo: {
    muscles: 'Cardio, cuisses',
    steps: [
      'Règle la selle : jambe presque tendue quand la pédale est en bas.',
      'Pédale à un rythme régulier, dos droit.',
      'Augmente la résistance progressivement.',
    ],
    mistakes: ['Selle trop basse (genoux qui souffrent).', 'Se balancer sur la selle.'],
  },
  rameur: {
    muscles: 'Cardio, dos, jambes',
    steps: [
      'Pousse d’abord avec les jambes, puis bascule légèrement le buste, puis tire avec les bras.',
      'Au retour : bras, buste, puis jambes.',
      'Garde le dos droit et un rythme régulier.',
    ],
    mistakes: ['Tirer surtout avec les bras.', 'Arrondir le dos.'],
  },
  elliptique: {
    muscles: 'Cardio, tout le corps',
    steps: [
      'Pieds bien à plat sur les pédales, buste droit.',
      'Pousse et tire les poignées pour faire travailler aussi le haut du corps.',
      'Garde un rythme régulier, augmente la résistance petit à petit.',
    ],
    mistakes: ['S’affaisser sur les poignées.', 'Décoller les talons.'],
  },
  corde: {
    muscles: 'Cardio, mollets, coordination',
    steps: [
      'Coudes près du corps, la rotation vient des poignets.',
      'Petits sauts sur la pointe des pieds, genoux souples.',
      'Commence par des séries courtes avec des pauses.',
    ],
    mistakes: ['Sauter trop haut.', 'Faire tourner la corde avec les bras.'],
  },
}

/** Lien vers des vidéos de démonstration (recherche YouTube). */
export function videoUrl(exerciseName: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${exerciseName} musculation technique exécution`)}`
}
