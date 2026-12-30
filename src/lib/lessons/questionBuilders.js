/**
 * Fabrique les deux formes de questions repetees d'une lecon a l'autre :
 * « Is he / she / it ...? » et « Where's the ...? ».
 */

import { LANDMARKS, OBJECT_POSITIONS } from './objectPositions.js'

/** `prompt` commence par « Is he », « Is she » ou « Is it » : la reponse reprend le pronom. */
export function yesNoQuestion({ prompt, french, picture, isTrue }) {
  const pronoun = prompt.split(' ')[1]
  const yes = `Yes, ${pronoun} is.`
  const no = `No, ${pronoun} is not.`

  return { prompt, french, picture, answer: isTrue ? yes : no, choices: [yes, no] }
}

/** Le repere dessine pour chaque position, et les reponses proposees autour d'elle. */
const SCENE_BY_POSITION = {
  [OBJECT_POSITIONS.in]: {
    landmark: LANDMARKS.openBox,
    phrase: 'in the box',
    proposedPhrases: ['on the box', 'in the box', 'next to the box'],
  },
  [OBJECT_POSITIONS.on]: {
    landmark: LANDMARKS.table,
    phrase: 'on the table',
    proposedPhrases: ['under the table', 'next to the table', 'on the table'],
  },
  [OBJECT_POSITIONS.under]: {
    landmark: LANDMARKS.table,
    phrase: 'under the table',
    proposedPhrases: ['under the table', 'on the table', 'next to the table'],
  },
  [OBJECT_POSITIONS.nextTo]: {
    landmark: LANDMARKS.box,
    phrase: 'next to the box',
    proposedPhrases: ['in the box', 'next to the box', 'on the box'],
  },
}

/** `pronoun` : « It » pour une chose ou un animal, « He » ou « She » pour une personne. */
export function whereQuestion({ thing, french, object, position, pronoun = 'It' }) {
  const { landmark, phrase, proposedPhrases } = SCENE_BY_POSITION[position]
  const sayPlace = (place) => `${pronoun} is ${place}.`

  return {
    prompt: `Where's the ${thing}?`,
    french,
    scene: { object, landmark, position },
    answer: sayPlace(phrase),
    choices: proposedPhrases.map(sayPlace),
  }
}
