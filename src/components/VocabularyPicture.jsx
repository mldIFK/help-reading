/**
 * Image d'un mot de vocabulaire. La plupart des mots ont un emoji ; ceux qui
 * n'en ont pas (la balançoire, la bascule…) ont un image livrée avec l'appli.
 */

import auntDrawing from './pictures/aunt.png'
import climbingFrameDrawing from './pictures/climbing-frame.png'
import roundaboutDrawing from './pictures/roundabout.png'
import sandpitDrawing from './pictures/sandpit.png'
import seesawDrawing from './pictures/seesaw.png'
import swingDrawing from './pictures/swing.png'
import uncleDrawing from './pictures/uncle.png'
import Pictogram from './Pictogram.jsx'

const DRAWING_SOURCES_BY_NAME = {
  aunt: auntDrawing,
  'climbing-frame': climbingFrameDrawing,
  roundabout: roundaboutDrawing,
  sandpit: sandpitDrawing,
  seesaw: seesawDrawing,
  swing: swingDrawing,
  uncle: uncleDrawing,
}

export default function VocabularyPicture({ entry, fallbackEmoji }) {
  const drawingSource = DRAWING_SOURCES_BY_NAME[entry.drawing]

  if (drawingSource) {
    return <img className="drawing" src={drawingSource} alt={entry.english} />
  }

  return <div className="emoji"><Pictogram emoji={entry.emoji ?? fallbackEmoji} /></div>
}
