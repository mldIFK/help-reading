/**
 * Emojis que l'appli remplace par ses propres dessins, pour que les cartes, les
 * questions et les scènes montrent la même image d'un mot.
 */

import { pictogramFileName } from './pictograms.js'

const DRAWN_OBJECTS = {
  '🖊️': 'pen',
  '📏': 'ruler',
  '✏️': 'pencil',
  '📕': 'book',
  '🔲': 'rubber',
  '📁': 'folder',
  '🎒': 'bag',
  '📚': 'bookcase',
  '🧰': 'pencil-case',
  '🐶': 'dog',
  '🐱': 'cat',
  '🐦': 'bird',
  '🐟': 'fish',
  '🐴': 'horse',
  '🐰': 'rabbit',
  '🐭': 'mouse',
  '🐮': 'cow',
  '🐑': 'sheep',
  '🦆': 'duck',
  '👩': 'mother',
  '👨': 'father',
  '👧': 'sister',
  '👦': 'brother',
  '👵': 'grandmother',
  '👴': 'grandfather',
  '🍎': 'apple',
  '🍌': 'banana',
  '🍞': 'bread',
  '🥛': 'milk',
  '💧': 'water',
  '🧀': 'cheese',
  '🥚': 'egg',
  '🍰': 'cake',
  '🍊': 'orange-fruit',
  '🍫': 'chocolate',
  '👟': 'shoes',
  '👖': 'trousers',
  '👗': 'dress',
  '👕': 'shirt',
  '🎩': 'hat',
  '🧥': 'coat',
  '🧦': 'socks',
  '🧤': 'gloves',
  '⚽': 'ball',
  '📦': 'box',
  '🪆': 'doll',
  '🧸': 'teddy-bear',
  '📥': 'in',
  '🔛': 'on',
  '⬇️': 'under',
  '↔️': 'next-to',
}

/** Ces ronds de couleur servent aussi de balles dans les scènes de position. */
const DRAWN_COLOURS = {
  '🔴': 'red',
  '🔵': 'blue',
  '🟢': 'green',
  '🟡': 'yellow',
  '🟠': 'orange',
  '🟣': 'purple',
  '🌸': 'pink',
  '🟤': 'brown',
  '⚫': 'black',
  '⚪': 'white',
}

function indexByFileName(drawingNamesByPictogram) {
  return new Map(
    Object.entries(drawingNamesByPictogram).map(([pictogram, drawingName]) => [
      pictogramFileName(pictogram),
      drawingName,
    ])
  )
}

const OBJECT_DRAWINGS = indexByFileName(DRAWN_OBJECTS)
const COLOUR_DRAWINGS = indexByFileName(DRAWN_COLOURS)

export function findDrawingName(pictogram, { isBall = false } = {}) {
  const fileName = pictogramFileName(pictogram ?? '')
  const colourDrawing = isBall ? undefined : COLOUR_DRAWINGS.get(fileName)

  return OBJECT_DRAWINGS.get(fileName) ?? colourDrawing
}
