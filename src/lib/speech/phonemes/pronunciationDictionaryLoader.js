/**
 * Chargement du dictionnaire de prononciation.
 *
 * Le fichier pese pres de deux mega-octets : il est demande une seule fois, a
 * la premiere lecture par la voix enregistree, puis conserve en memoire. Tant
 * que personne n'a enregistre de son, il n'est jamais telecharge.
 */

import { createPronunciationDictionary } from './pronunciationDictionary.js'

let loadingDictionary = null

export function loadPronunciationDictionary() {
  loadingDictionary ??= fetchDictionary()

  return loadingDictionary
}

async function fetchDictionary() {
  // Le site publié vit sous un sous-dossier : l'adresse part de la base de l'appli.
  const response = await fetch(`${import.meta.env.BASE_URL}pronunciation/en-GB.txt`)
  const contentType = response.headers.get('content-type') ?? ''

  // Un code 200 ne suffit pas : devant une adresse inconnue, le serveur de
  // developpement renvoie la page de l'application, en 200.
  if (!response.ok || contentType.includes('text/html')) {
    loadingDictionary = null
    throw new Error(
      'dictionnaire de prononciation absent — lance « npm run pronunciation-dictionary »'
    )
  }

  return createPronunciationDictionary(await response.text())
}
