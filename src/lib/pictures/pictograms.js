/**
 * Découpe une image écrite en emojis et retrouve le nom du fichier de
 * l'illustration correspondante.
 */

/** Sélecteur invisible « afficher en couleur » : présent ou non selon la saisie. */
const DISPLAY_VARIANT_SELECTOR = '\uFE0F'

export function splitIntoPictograms(picture) {
  const segmenter = new Intl.Segmenter()
  return [...segmenter.segment(picture ?? '')].map(({ segment }) => segment)
}

export function pictogramFileName(pictogram) {
  return [...pictogram]
    .filter((character) => character !== DISPLAY_VARIANT_SELECTOR)
    .map((character) => character.codePointAt(0).toString(16))
    .join('-')
}
