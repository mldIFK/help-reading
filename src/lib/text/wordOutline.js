/**
 * Silhouette d'un mot à écrire en dictée : les lettres cachées deviennent des
 * tirets, les espaces et traits d'union restent visibles pour que l'enfant voie
 * combien de mots et de lettres sont attendus.
 */

const SEPARATORS = [' ', '-']

export function buildWordOutline(word, revealedLetterCount) {
  let lettersLeftToReveal = revealedLetterCount

  return [...(word ?? '')]
    .map((character) => {
      if (SEPARATORS.includes(character)) return character
      if (lettersLeftToReveal <= 0) return '_'

      lettersLeftToReveal -= 1
      return character
    })
    .join('')
}
