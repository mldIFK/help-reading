/**
 * Questions « Is he / she / it? » et « Where's? » ajoutees a chaque lecon
 * livree, avec le vocabulaire de cette lecon.
 */

import { OBJECT_POSITIONS } from './objectPositions.js'
import { whereQuestion, yesNoQuestion } from './questionBuilders.js'

const { in: IN, on: ON, under: UNDER, nextTo: NEXT_TO } = OBJECT_POSITIONS

export const SHARED_QUESTIONS_BY_LESSON_ID = {
  school: [
    yesNoQuestion({ prompt: 'Is it a pen?', french: 'Est-ce un stylo ?', picture: '🖊️', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a bag?', french: 'Est-ce un sac ?', picture: '📕', isTrue: false }),
    whereQuestion({ thing: 'pencil', french: 'Où est le crayon ?', object: '✏️', position: IN }),
    whereQuestion({ thing: 'book', french: 'Où est le livre ?', object: '📕', position: ON }),
  ],
  colours: [
    yesNoQuestion({ prompt: 'Is it red?', french: 'Est-ce rouge ?', picture: '🔴', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it blue?', french: 'Est-ce bleu ?', picture: '🟡', isTrue: false }),
    whereQuestion({ thing: 'green ball', french: 'Où est la balle verte ?', object: '🟢', position: UNDER }),
  ],
  body: [
    yesNoQuestion({ prompt: 'Is it a nose?', french: 'Est-ce un nez ?', picture: '👃', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a hand?', french: 'Est-ce une main ?', picture: '🦶', isTrue: false }),
    whereQuestion({ thing: 'hand', french: 'Où est la main ?', object: '🖐️', position: ON }),
  ],
  greetings: [
    yesNoQuestion({ prompt: 'Is he happy?', french: 'Est-il content ?', picture: '👦😀', isTrue: true }),
    yesNoQuestion({ prompt: 'Is she sorry?', french: 'Est-elle désolée ?', picture: '👧😀', isTrue: false }),
    whereQuestion({ thing: 'girl', french: 'Où est la fille ?', object: '👧', position: NEXT_TO, pronoun: 'She' }),
  ],
  numbers: [
    yesNoQuestion({ prompt: 'Is it three?', french: 'Est-ce trois ?', picture: '3️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it ten?', french: 'Est-ce dix ?', picture: '2️⃣', isTrue: false }),
    whereQuestion({ thing: 'number five', french: 'Où est le numéro cinq ?', object: '5️⃣', position: IN }),
  ],
  animals: [
    yesNoQuestion({ prompt: 'Is it a cat?', french: 'Est-ce un chat ?', picture: '🐱', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a horse?', french: 'Est-ce un cheval ?', picture: '🐮', isTrue: false }),
    whereQuestion({ thing: 'dog', french: 'Où est le chien ?', object: '🐶', position: UNDER }),
    whereQuestion({ thing: 'rabbit', french: 'Où est le lapin ?', object: '🐰', position: IN }),
  ],
  family: [
    yesNoQuestion({ prompt: 'Is he a baby?', french: 'Est-ce un bébé ?', picture: '👶', isTrue: true }),
    yesNoQuestion({ prompt: 'Is she a grandmother?', french: 'Est-ce une grand-mère ?', picture: '👧', isTrue: false }),
    whereQuestion({ thing: 'baby', french: 'Où est le bébé ?', object: '👶', position: IN, pronoun: 'He' }),
  ],
  food: [
    yesNoQuestion({ prompt: 'Is it an apple?', french: 'Est-ce une pomme ?', picture: '🍎', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it milk?', french: 'Est-ce du lait ?', picture: '🍞', isTrue: false }),
    whereQuestion({ thing: 'cake', french: 'Où est le gâteau ?', object: '🍰', position: ON }),
  ],
  days: [
    yesNoQuestion({ prompt: 'Is it Monday?', french: 'Est-ce lundi (le premier jour) ?', picture: '📅1️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it Sunday?', french: 'Est-ce dimanche ?', picture: '📅2️⃣', isTrue: false }),
    whereQuestion({ thing: 'calendar', french: 'Où est le calendrier ?', object: '📅', position: ON }),
  ],
  clothes: [
    yesNoQuestion({ prompt: 'Is it a dress?', french: 'Est-ce une robe ?', picture: '👗', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a hat?', french: 'Est-ce un chapeau ?', picture: '🧥', isTrue: false }),
    whereQuestion({ thing: 'coat', french: 'Où est le manteau ?', object: '🧥', position: NEXT_TO }),
  ],
  'first-sentences': [
    yesNoQuestion({ prompt: 'Is she seven?', french: 'A-t-elle sept ans ?', picture: '👧7️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is he seven?', french: 'A-t-il sept ans ?', picture: '👦5️⃣', isTrue: false }),
    whereQuestion({ thing: 'boy', french: 'Où est le garçon ?', object: '👦', position: UNDER, pronoun: 'He' }),
  ],
  'story-my-little-cat': [
    yesNoQuestion({ prompt: 'Is it a little cat?', french: 'Est-ce un petit chat ?', picture: '🐱', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a tree?', french: 'Est-ce un arbre ?', picture: '🐱', isTrue: false }),
    whereQuestion({ thing: 'cat', french: 'Où est le chat ?', object: '🐱', position: UNDER }),
  ],
  jobs: [whereQuestion({ thing: 'pilot', french: 'Où est le pilote ?', object: '👨‍✈️', position: NEXT_TO, pronoun: 'He' })],
  'he-she-it': [whereQuestion({ thing: 'girl', french: 'Où est la fille ?', object: '👧', position: UNDER, pronoun: 'She' })],
  'water-changes': [yesNoQuestion({ prompt: 'Is it steam?', french: 'Est-ce de la vapeur ?', picture: '🧊', isTrue: false }), whereQuestion({ thing: 'ice', french: 'Où est la glace ?', object: '🧊', position: IN })],
  'living-things': [yesNoQuestion({ prompt: 'Is it living?', french: 'Est-ce vivant ?', picture: '🐶', isTrue: true }), whereQuestion({ thing: 'plant', french: 'Où est la plante ?', object: '🪴', position: NEXT_TO })],
  'where-is-it': [
    yesNoQuestion({ prompt: 'Is it a box?', french: 'Est-ce une boîte ?', picture: '📦', isTrue: true }),
    whereQuestion({ thing: 'apple', french: 'Où est la pomme ?', object: '🍎', position: ON }),
  ],
  'toys-belongings': [
    yesNoQuestion({ prompt: 'Is it a kite?', french: 'Est-ce un cerf-volant ?', picture: '🪁', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a doll?', french: 'Est-ce une poupée ?', picture: '🤖', isTrue: false }),
    whereQuestion({ thing: 'teddy bear', french: 'Où est l’ours en peluche ?', object: '🧸', position: ON }),
    whereQuestion({ thing: 'ball', french: 'Où est le ballon ?', object: '⚽', position: UNDER }),
  ],
}
