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
    yesNoQuestion({ prompt: 'Is it a ruler?', french: 'Est-ce une règle ?', picture: '📏', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a book?', french: 'Est-ce un livre ?', picture: '✏️', isTrue: false }),
  ],
  colours: [
    yesNoQuestion({ prompt: 'Is it red?', french: 'Est-ce rouge ?', picture: '🔴', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it blue?', french: 'Est-ce bleu ?', picture: '🟡', isTrue: false }),
    whereQuestion({ thing: 'green ball', french: 'Où est la balle verte ?', object: '🟢', position: UNDER }),
    yesNoQuestion({ prompt: 'Is it green?', french: 'Est-ce vert ?', picture: '🟢', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it black?', french: 'Est-ce noir ?', picture: '⚪', isTrue: false }),
    whereQuestion({ thing: 'yellow ball', french: 'Où est la balle jaune ?', object: '🟡', position: ON }),
  ],
  body: [
    yesNoQuestion({ prompt: 'Is it a nose?', french: 'Est-ce un nez ?', picture: '👃', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a hand?', french: 'Est-ce une main ?', picture: '🦶', isTrue: false }),
    whereQuestion({ thing: 'hand', french: 'Où est la main ?', object: '🖐️', position: ON }),
    yesNoQuestion({ prompt: 'Is it a mouth?', french: 'Est-ce une bouche ?', picture: '👄', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it an ear?', french: 'Est-ce une oreille ?', picture: '👁️', isTrue: false }),
    whereQuestion({ thing: 'foot', french: 'Où est le pied ?', object: '🦶', position: UNDER }),
  ],
  greetings: [
    yesNoQuestion({ prompt: 'Is he happy?', french: 'Est-il content ?', picture: '👦😀', isTrue: true }),
    yesNoQuestion({ prompt: 'Is she sorry?', french: 'Est-elle désolée ?', picture: '👧😀', isTrue: false }),
    whereQuestion({ thing: 'girl', french: 'Où est la fille ?', object: '👧', position: NEXT_TO, pronoun: 'She' }),
    yesNoQuestion({ prompt: 'Is she happy?', french: 'Est-elle contente ?', picture: '👧😀', isTrue: true }),
    yesNoQuestion({ prompt: 'Is he sorry?', french: 'Est-il désolé ?', picture: '👦😀', isTrue: false }),
    whereQuestion({ thing: 'boy', french: 'Où est le garçon ?', object: '👦', position: IN, pronoun: 'He' }),
  ],
  numbers: [
    yesNoQuestion({ prompt: 'Is it three?', french: 'Est-ce trois ?', picture: '3️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it ten?', french: 'Est-ce dix ?', picture: '2️⃣', isTrue: false }),
    whereQuestion({ thing: 'number five', french: 'Où est le numéro cinq ?', object: '5️⃣', position: IN }),
    yesNoQuestion({ prompt: 'Is it seven?', french: 'Est-ce sept ?', picture: '7️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it four?', french: 'Est-ce quatre ?', picture: '9️⃣', isTrue: false }),
    whereQuestion({ thing: 'number one', french: 'Où est le numéro un ?', object: '1️⃣', position: ON }),
  ],
  animals: [
    yesNoQuestion({ prompt: 'Is it a cat?', french: 'Est-ce un chat ?', picture: '🐱', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a horse?', french: 'Est-ce un cheval ?', picture: '🐮', isTrue: false }),
    whereQuestion({ thing: 'dog', french: 'Où est le chien ?', object: '🐶', position: UNDER }),
    whereQuestion({ thing: 'rabbit', french: 'Où est le lapin ?', object: '🐰', position: IN }),
    yesNoQuestion({ prompt: 'Is it a duck?', french: 'Est-ce un canard ?', picture: '🦆', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a fish?', french: 'Est-ce un poisson ?', picture: '🐦', isTrue: false }),
  ],
  family: [
    yesNoQuestion({ prompt: 'Is he a baby?', french: 'Est-ce un bébé ?', picture: '👶', isTrue: true }),
    yesNoQuestion({ prompt: 'Is she a grandmother?', french: 'Est-ce une grand-mère ?', picture: '👧', isTrue: false }),
    whereQuestion({ thing: 'baby', french: 'Où est le bébé ?', object: '👶', position: IN, pronoun: 'He' }),
    yesNoQuestion({ prompt: 'Is she a mother?', french: 'Est-ce une maman ?', picture: '👩', isTrue: true }),
    yesNoQuestion({ prompt: 'Is he a grandfather?', french: 'Est-ce un grand-père ?', picture: '👦', isTrue: false }),
    whereQuestion({ thing: 'girl', french: 'Où est la fille ?', object: '👧', position: UNDER, pronoun: 'She' }),
  ],
  food: [
    yesNoQuestion({ prompt: 'Is it an apple?', french: 'Est-ce une pomme ?', picture: '🍎', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it milk?', french: 'Est-ce du lait ?', picture: '🍞', isTrue: false }),
    whereQuestion({ thing: 'cake', french: 'Où est le gâteau ?', object: '🍰', position: ON }),
    yesNoQuestion({ prompt: 'Is it a banana?', french: 'Est-ce une banane ?', picture: '🍌', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it cheese?', french: 'Est-ce du fromage ?', picture: '🥚', isTrue: false }),
    whereQuestion({ thing: 'apple', french: 'Où est la pomme ?', object: '🍎', position: IN }),
  ],
  days: [
    yesNoQuestion({ prompt: 'Is it Monday?', french: 'Est-ce lundi (le premier jour) ?', picture: '📅1️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it Sunday?', french: 'Est-ce dimanche ?', picture: '📅2️⃣', isTrue: false }),
    whereQuestion({ thing: 'calendar', french: 'Où est le calendrier ?', object: '📅', position: ON }),
    yesNoQuestion({ prompt: 'Is it Friday?', french: 'Est-ce vendredi (le cinquième jour) ?', picture: '📅5️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it Tuesday?', french: 'Est-ce mardi ?', picture: '📅4️⃣', isTrue: false }),
    whereQuestion({ thing: 'book', french: 'Où est le livre ?', object: '📕', position: UNDER }),
  ],
  clothes: [
    yesNoQuestion({ prompt: 'Is it a dress?', french: 'Est-ce une robe ?', picture: '👗', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a hat?', french: 'Est-ce un chapeau ?', picture: '🧥', isTrue: false }),
    whereQuestion({ thing: 'coat', french: 'Où est le manteau ?', object: '🧥', position: NEXT_TO }),
    yesNoQuestion({ prompt: 'Is it a shirt?', french: 'Est-ce une chemise ?', picture: '👕', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a glove?', french: 'Est-ce un gant ?', picture: '🧦', isTrue: false }),
    whereQuestion({ thing: 'hat', french: 'Où est le chapeau ?', object: '🎩', position: ON }),
  ],
  'first-sentences': [
    yesNoQuestion({ prompt: 'Is she seven?', french: 'A-t-elle sept ans ?', picture: '👧7️⃣', isTrue: true }),
    yesNoQuestion({ prompt: 'Is he seven?', french: 'A-t-il sept ans ?', picture: '👦5️⃣', isTrue: false }),
    whereQuestion({ thing: 'boy', french: 'Où est le garçon ?', object: '👦', position: UNDER, pronoun: 'He' }),
    yesNoQuestion({ prompt: 'Is it a house?', french: 'Est-ce une maison ?', picture: '🏠', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a cake?', french: 'Est-ce un gâteau ?', picture: '🏠', isTrue: false }),
    whereQuestion({ thing: 'girl', french: 'Où est la fille ?', object: '👧', position: NEXT_TO, pronoun: 'She' }),
  ],
  'story-my-little-cat': [
    yesNoQuestion({ prompt: 'Is it a little cat?', french: 'Est-ce un petit chat ?', picture: '🐱', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a tree?', french: 'Est-ce un arbre ?', picture: '🐱', isTrue: false }),
    whereQuestion({ thing: 'cat', french: 'Où est le chat ?', object: '🐱', position: UNDER }),
    yesNoQuestion({ prompt: 'Is it a garden?', french: 'Est-ce un jardin ?', picture: '🌳', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a dog?', french: 'Est-ce un chien ?', picture: '🐱', isTrue: false }),
    whereQuestion({ thing: 'tree', french: 'Où est l’arbre ?', object: '🌲', position: NEXT_TO }),
  ],
  jobs: [whereQuestion({ thing: 'pilot', french: 'Où est le pilote ?', object: '👨‍✈️', position: NEXT_TO, pronoun: 'He' })],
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
    yesNoQuestion({ prompt: 'Is it a car?', french: 'Est-ce une voiture ?', picture: '🚗', isTrue: true }),
    yesNoQuestion({ prompt: 'Is it a bike?', french: 'Est-ce un vélo ?', picture: '🤖', isTrue: false }),
    whereQuestion({ thing: 'kite', french: 'Où est le cerf-volant ?', object: '🪁', position: NEXT_TO }),
  ],
}
