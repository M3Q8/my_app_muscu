import type { Target } from './db'

/** [exercice, séries, reps min, reps max, repos en s] — pour un exercice en durée, les « reps » sont des secondes. */
type Item = [exerciseId: string, sets: number, repsMin: number, repsMax: number, rest: number]

export interface ProgramSession {
  name: string
  items: Item[]
}

export interface Program {
  id: string
  name: string
  level: 'Débutant' | 'Intermédiaire' | 'Tous niveaux'
  frequency: string
  description: string
  sessions: ProgramSession[]
}

// Repos : 2 à 3 min sur les gros mouvements, 1 min à 1 min 30 sur l'isolation.
const BIG = 150
const MID = 120
const ISO = 75

export const PROGRAMS: Program[] = [
  {
    id: 'full-body',
    name: 'Full body',
    level: 'Débutant',
    frequency: '3 séances par semaine (A, B, A puis B, A, B…)',
    description:
      'Tout le corps à chaque séance, sur les mouvements de base. Idéal pour débuter ou reprendre : progression rapide et récupération facile.',
    sessions: [
      {
        name: 'Full body A',
        items: [
          ['squat', 3, 8, 10, BIG],
          ['developpe-couche', 3, 8, 10, BIG],
          ['rowing-barre', 3, 8, 10, MID],
          ['developpe-militaire', 2, 10, 12, MID],
          ['curl-biceps', 2, 10, 12, ISO],
          ['gainage', 3, 30, 45, 60],
        ],
      },
      {
        name: 'Full body B',
        items: [
          ['souleve-de-terre-roumain', 3, 8, 10, BIG],
          ['developpe-incline-halteres', 3, 10, 12, MID],
          ['tirage-vertical', 3, 10, 12, MID],
          ['fentes', 2, 10, 12, MID],
          ['elevations-laterales', 2, 12, 15, ISO],
          ['extension-triceps', 2, 12, 15, ISO],
        ],
      },
    ],
  },
  {
    id: 'haut-bas',
    name: 'Haut / Bas',
    level: 'Intermédiaire',
    frequency: '4 séances par semaine (Haut 1, Bas 1, repos, Haut 2, Bas 2)',
    description:
      'Le haut et le bas du corps en alternance, chacun travaillé 2 fois par semaine. Plus de volume que le full body, pour continuer à progresser.',
    sessions: [
      {
        name: 'Haut 1',
        items: [
          ['developpe-couche', 4, 6, 8, BIG],
          ['rowing-barre', 4, 6, 8, BIG],
          ['developpe-militaire', 3, 8, 10, MID],
          ['tirage-vertical', 3, 8, 10, MID],
          ['curl-halteres', 2, 10, 12, ISO],
          ['extension-triceps', 2, 10, 12, ISO],
        ],
      },
      {
        name: 'Bas 1',
        items: [
          ['squat', 4, 6, 8, BIG],
          ['souleve-de-terre-roumain', 3, 8, 10, BIG],
          ['presse-cuisses', 3, 10, 12, MID],
          ['leg-curl', 3, 10, 12, ISO],
          ['mollets-debout', 4, 12, 15, ISO],
          ['gainage', 3, 45, 60, 60],
        ],
      },
      {
        name: 'Haut 2',
        items: [
          ['developpe-incline-halteres', 4, 8, 10, MID],
          ['tractions', 4, 6, 10, MID],
          ['developpe-halteres-assis', 3, 10, 12, MID],
          ['rowing-haltere', 3, 10, 12, MID],
          ['elevations-laterales', 3, 12, 15, ISO],
          ['curl-marteau', 2, 10, 12, ISO],
        ],
      },
      {
        name: 'Bas 2',
        items: [
          ['souleve-de-terre', 3, 5, 5, 180],
          ['fentes', 3, 10, 12, MID],
          ['hip-thrust', 3, 10, 12, MID],
          ['leg-extension', 3, 12, 15, ISO],
          ['mollets-assis', 3, 15, 20, ISO],
          ['releves-jambes', 3, 10, 15, ISO],
        ],
      },
    ],
  },
  {
    id: 'ppl',
    name: 'Push / Pull / Legs',
    level: 'Intermédiaire',
    frequency: '3 séances par semaine, ou 6 en faisant le cycle 2 fois',
    description:
      'Poussée (pecs, épaules, triceps), tirage (dos, biceps) puis jambes. Un grand classique, simple à suivre et très complet.',
    sessions: [
      {
        name: 'Push',
        items: [
          ['developpe-couche', 4, 6, 8, BIG],
          ['developpe-militaire', 3, 8, 10, MID],
          ['developpe-incline-halteres', 3, 10, 12, MID],
          ['elevations-laterales', 3, 12, 15, ISO],
          ['ecarte-poulie', 2, 12, 15, ISO],
          ['extension-triceps', 3, 10, 12, ISO],
        ],
      },
      {
        name: 'Pull',
        items: [
          ['tractions', 4, 6, 10, MID],
          ['rowing-barre', 4, 8, 10, MID],
          ['tirage-horizontal', 3, 10, 12, MID],
          ['face-pull', 3, 15, 20, ISO],
          ['curl-biceps', 3, 10, 12, ISO],
          ['curl-marteau', 2, 10, 12, ISO],
        ],
      },
      {
        name: 'Legs',
        items: [
          ['squat', 4, 6, 8, BIG],
          ['souleve-de-terre-roumain', 3, 8, 10, BIG],
          ['presse-cuisses', 3, 10, 12, MID],
          ['leg-curl', 3, 10, 12, ISO],
          ['mollets-debout', 4, 12, 15, ISO],
          ['crunch-poulie', 3, 12, 15, ISO],
        ],
      },
    ],
  },
  {
    id: 'poids-du-corps',
    name: 'Poids du corps',
    level: 'Tous niveaux',
    frequency: '2 à 3 séances par semaine, sans matériel (une barre de traction suffit)',
    description:
      'Pour s’entraîner à la maison ou en extérieur. Quand tu dépasses le haut de la fourchette, ajoute des répétitions ou un lest.',
    sessions: [
      {
        name: 'Poids du corps',
        items: [
          ['pompes', 4, 10, 20, 90],
          ['tractions', 4, 5, 10, MID],
          ['dips', 3, 8, 15, 90],
          ['fentes', 3, 12, 15, 90],
          ['chaise', 3, 45, 60, 60],
          ['gainage', 3, 45, 60, 60],
          ['gainage-lateral', 2, 30, 45, 45],
        ],
      },
    ],
  },
]

export function planOf(session: ProgramSession): { exerciseIds: string[]; plan: Record<string, Target> } {
  const plan: Record<string, Target> = {}
  for (const [id, sets, repsMin, repsMax, rest] of session.items) plan[id] = { sets, repsMin, repsMax, rest }
  return { exerciseIds: session.items.map((i) => i[0]), plan }
}
