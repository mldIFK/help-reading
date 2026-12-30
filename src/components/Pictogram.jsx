/**
 * Affiche une image écrite en emojis avec les dessins de l'appli, ou à défaut
 * les illustrations Fluent Emoji de Microsoft (licence MIT), pour un rendu
 * identique sur tous les appareils. Un emoji sans image reste affiché tel quel.
 */

import { pictogramFileName, splitIntoPictograms } from '../lib/pictures/pictograms.js'
import { findDrawingName } from '../lib/pictures/drawnPictograms.js'

const ILLUSTRATION_SOURCES_BY_PATH = import.meta.glob('../assets/fluent-emoji/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

const DRAWING_SOURCES_BY_PATH = import.meta.glob('../assets/drawings/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function Pictogram({ emoji, isBall = false }) {
  return (
    <span className="pictogram">
      {splitIntoPictograms(emoji).map((pictogram, position) => {
        const drawingName = findDrawingName(pictogram, { isBall })
        const drawingSource = DRAWING_SOURCES_BY_PATH[`../assets/drawings/${drawingName}.png`]
        const source =
          drawingSource ??
          ILLUSTRATION_SOURCES_BY_PATH[`../assets/fluent-emoji/${pictogramFileName(pictogram)}.png`]

        if (!source) return pictogram

        return (
          <img
            key={position}
            className={drawingSource ? 'drawn' : undefined}
            src={source}
            alt={pictogram}
          />
        )
      })}
    </span>
  )
}
