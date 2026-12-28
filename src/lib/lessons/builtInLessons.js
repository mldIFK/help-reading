/**
 * Lecons fournies avec l'application, calibrees pour le CP, le CE1 et le CE2.
 *
 * Une lecon porte un vocabulaire, un texte a lire, ou les deux. Les lecons
 * ajoutees par le parent ont exactement la meme forme, pour que les trois
 * exercices ne fassent aucune difference entre les unes et les autres.
 */

import { BEGINNER_TOPIC_LESSONS } from './beginnerTopicLessons.js'
import { SHARED_QUESTIONS_BY_LESSON_ID } from './sharedLessonQuestions.js'

const LESSONS_BEFORE_SHARED_QUESTIONS = [
  {
    id: 'school',
    emoji: '🎒',
    title: 'At school',
    subtitle: 'Les fournitures scolaires',
    vocabulary: [
      { english: 'pen', french: 'stylo', emoji: '🖊️' },
      { english: 'ruler', french: 'règle', emoji: '📏' },
      { english: 'pencil', french: 'crayon', emoji: '✏️' },
      { english: 'book', french: 'livre', emoji: '📕' },
      { english: 'rubber', french: 'gomme', emoji: '🔲' },
      { english: 'folder', french: 'dossier', emoji: '📁' },
      { english: 'bag', french: 'sac', emoji: '🎒' },
      { english: 'bookcase', french: 'bibliothèque', emoji: '📚' },
      { english: 'pencil case', french: 'trousse', emoji: '🧰' },
    ],
    readingText:
      'In my bag, I have a pen, a pencil, a ruler and a rubber. My pencil case is green. My books are in the bookcase.',
  },
  {
    id: 'colours',
    emoji: '🎨',
    title: 'Colours',
    subtitle: 'Les couleurs',
    vocabulary: [
      { english: 'red', french: 'rouge', emoji: '🔴' },
      { english: 'blue', french: 'bleu', emoji: '🔵' },
      { english: 'green', french: 'vert', emoji: '🟢' },
      { english: 'yellow', french: 'jaune', emoji: '🟡' },
      { english: 'orange', french: 'orange', emoji: '🟠' },
      { english: 'purple', french: 'violet', emoji: '🟣' },
      { english: 'pink', french: 'rose', emoji: '🌸' },
      { english: 'brown', french: 'marron', emoji: '🟤' },
      { english: 'black', french: 'noir', emoji: '⚫' },
      { english: 'white', french: 'blanc', emoji: '⚪' },
    ],
    readingText: 'The sky is blue. The sun is yellow. My favourite colour is green.',
  },
  {
    id: 'body',
    emoji: '🖐️',
    title: 'My body',
    subtitle: 'Le corps',
    vocabulary: [
      { english: 'head', french: 'tête', emoji: '🧠' },
      { english: 'hair', french: 'cheveux', emoji: '💇' },
      { english: 'eye', french: 'œil', emoji: '👁️' },
      { english: 'nose', french: 'nez', emoji: '👃' },
      { english: 'mouth', french: 'bouche', emoji: '👄' },
      { english: 'ear', french: 'oreille', emoji: '👂' },
      { english: 'hand', french: 'main', emoji: '🖐️' },
      { english: 'foot', french: 'pied', emoji: '🦶' },
      { english: 'leg', french: 'jambe', emoji: '🦵' },
      { english: 'arm', french: 'bras', emoji: '💪' },
    ],
    readingText: 'I have two eyes, one nose and two ears. Touch your head!',
  },
  {
    id: 'greetings',
    emoji: '👋',
    title: 'Hello!',
    subtitle: 'Dire bonjour',
    vocabulary: [
      { english: 'hello', french: 'bonjour', emoji: '👋' },
      { english: 'hi', french: 'salut', emoji: '🙂' },
      { english: 'goodbye', french: 'au revoir', emoji: '👋' },
      { english: 'please', french: "s'il te plaît", emoji: '🙏' },
      { english: 'thank you', french: 'merci', emoji: '💛' },
      { english: 'yes', french: 'oui', emoji: '✅' },
      { english: 'no', french: 'non', emoji: '❌' },
      { english: 'sorry', french: 'pardon', emoji: '😔' },
    ],
    readingText: 'Hello! My name is Lucy. I am seven years old. How are you?',
  },
  {
    id: 'numbers',
    emoji: '🔢',
    title: 'Numbers',
    subtitle: 'Les nombres de 1 à 12',
    vocabulary: [
      { english: 'one', french: 'un', emoji: '1️⃣' },
      { english: 'two', french: 'deux', emoji: '2️⃣' },
      { english: 'three', french: 'trois', emoji: '3️⃣' },
      { english: 'four', french: 'quatre', emoji: '4️⃣' },
      { english: 'five', french: 'cinq', emoji: '5️⃣' },
      { english: 'six', french: 'six', emoji: '6️⃣' },
      { english: 'seven', french: 'sept', emoji: '7️⃣' },
      { english: 'eight', french: 'huit', emoji: '8️⃣' },
      { english: 'nine', french: 'neuf', emoji: '9️⃣' },
      { english: 'ten', french: 'dix', emoji: '🔟' },
      { english: 'eleven', french: 'onze', emoji: '🎈' },
      { english: 'twelve', french: 'douze', emoji: '🎈' },
    ],
    readingText: 'One, two, three, four, five. I can count to twelve!',
  },
  {
    id: 'animals',
    emoji: '🐶',
    title: 'Animals',
    subtitle: 'Les animaux',
    vocabulary: [
      { english: 'dog', french: 'chien', emoji: '🐶' },
      { english: 'cat', french: 'chat', emoji: '🐱' },
      { english: 'bird', french: 'oiseau', emoji: '🐦' },
      { english: 'fish', french: 'poisson', emoji: '🐟' },
      { english: 'horse', french: 'cheval', emoji: '🐴' },
      { english: 'rabbit', french: 'lapin', emoji: '🐰' },
      { english: 'mouse', french: 'souris', emoji: '🐭' },
      { english: 'cow', french: 'vache', emoji: '🐮' },
      { english: 'sheep', french: 'mouton', emoji: '🐑' },
      { english: 'duck', french: 'canard', emoji: '🦆' },
    ],
    readingText: 'I have a cat. My cat is black and white. She likes to sleep on my bed.',
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧',
    title: 'My family',
    subtitle: 'La famille',
    vocabulary: [
      { english: 'mother', french: 'maman', emoji: '👩' },
      { english: 'father', french: 'papa', emoji: '👨' },
      { english: 'sister', french: 'sœur', emoji: '👧' },
      { english: 'brother', french: 'frère', emoji: '👦' },
      { english: 'baby', french: 'bébé', emoji: '👶' },
      { english: 'grandmother', french: 'grand-mère', emoji: '👵' },
      { english: 'grandfather', french: 'grand-père', emoji: '👴' },
      { english: 'friend', french: 'ami', emoji: '🧒' },
    ],
    readingText: 'This is my family. I have one brother and one sister. We live in a big house.',
  },
  {
    id: 'food',
    emoji: '🍎',
    title: 'Food',
    subtitle: 'La nourriture',
    vocabulary: [
      { english: 'apple', french: 'pomme', emoji: '🍎' },
      { english: 'banana', french: 'banane', emoji: '🍌' },
      { english: 'bread', french: 'pain', emoji: '🍞' },
      { english: 'milk', french: 'lait', emoji: '🥛' },
      { english: 'water', french: 'eau', emoji: '💧' },
      { english: 'cheese', french: 'fromage', emoji: '🧀' },
      { english: 'egg', french: 'œuf', emoji: '🥚' },
      { english: 'cake', french: 'gâteau', emoji: '🍰' },
      { english: 'orange', french: 'orange', emoji: '🍊' },
      { english: 'chocolate', french: 'chocolat', emoji: '🍫' },
    ],
    readingText: 'I like apples and bread. I do not like milk. What do you like?',
  },
  {
    id: 'days',
    emoji: '📅',
    title: 'Days of the week',
    subtitle: 'Les jours',
    vocabulary: [
      { english: 'Monday', french: 'lundi', emoji: '1️⃣' },
      { english: 'Tuesday', french: 'mardi', emoji: '2️⃣' },
      { english: 'Wednesday', french: 'mercredi', emoji: '3️⃣' },
      { english: 'Thursday', french: 'jeudi', emoji: '4️⃣' },
      { english: 'Friday', french: 'vendredi', emoji: '5️⃣' },
      { english: 'Saturday', french: 'samedi', emoji: '6️⃣' },
      { english: 'Sunday', french: 'dimanche', emoji: '7️⃣' },
    ],
    readingText: 'Today is Monday. Tomorrow is Tuesday. On Saturday I play with my friends.',
  },
  {
    id: 'clothes',
    emoji: '👕',
    title: 'Clothes',
    subtitle: 'Les vêtements',
    vocabulary: [
      { english: 'shoes', french: 'chaussures', emoji: '👟' },
      { english: 'trousers', french: 'pantalon', emoji: '👖' },
      { english: 'dress', french: 'robe', emoji: '👗' },
      { english: 'shirt', french: 'chemise', emoji: '👕' },
      { english: 'hat', french: 'chapeau', emoji: '🎩' },
      { english: 'coat', french: 'manteau', emoji: '🧥' },
      { english: 'socks', french: 'chaussettes', emoji: '🧦' },
      { english: 'gloves', french: 'gants', emoji: '🧤' },
    ],
    readingText: 'I am wearing a blue dress and white shoes. It is cold, take your coat!',
  },
  {
    id: 'first-sentences',
    emoji: '💬',
    title: 'My first sentences',
    subtitle: 'Petites phrases',
    vocabulary: [
      { english: 'What is your name?', french: 'Comment tu t’appelles ?', emoji: '❓' },
      { english: 'My name is Lucy.', french: "Je m'appelle Lucy.", emoji: '🙋' },
      { english: 'How old are you?', french: 'Quel âge as-tu ?', emoji: '🎂' },
      { english: 'I am seven.', french: "J'ai sept ans.", emoji: '7️⃣' },
      { english: 'How are you?', french: 'Comment vas-tu ?', emoji: '🙂' },
      { english: 'I am fine, thank you.', french: 'Je vais bien, merci.', emoji: '😊' },
      { english: 'Where do you live?', french: 'Où habites-tu ?', emoji: '🏠' },
      { english: 'I live in France.', french: "J'habite en France.", emoji: '🇫🇷' },
    ],
    readingText:
      'Hello! What is your name? My name is Lucy. How old are you? I am seven years old. I live in France with my family.',
  },
  {
    id: 'story-my-little-cat',
    emoji: '📖',
    title: 'Story: My little cat',
    subtitle: 'Petite histoire à lire',
    vocabulary: [
      { english: 'little', french: 'petit', emoji: '🐾' },
      { english: 'garden', french: 'jardin', emoji: '🌳' },
      { english: 'tree', french: 'arbre', emoji: '🌲' },
      { english: 'run', french: 'courir', emoji: '🏃' },
      { english: 'happy', french: 'heureux', emoji: '😀' },
    ],
    readingText:
      'I have a little cat. Her name is Mia. She is black and white. Every morning, Mia runs in the garden. She likes to climb the big tree. In the evening, she sleeps on my bed. I am very happy with my cat.',
  },
  ...BEGINNER_TOPIC_LESSONS,
]

export const BUILT_IN_LESSONS = LESSONS_BEFORE_SHARED_QUESTIONS.map((lesson) => ({
  ...lesson,
  questions: [...(lesson.questions ?? []), ...SHARED_QUESTIONS_BY_LESSON_ID[lesson.id]],
}))

export function findBuiltInLesson(lessonId) {
  return BUILT_IN_LESSONS.find((lesson) => lesson.id === lessonId) ?? null
}
