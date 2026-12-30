import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Pictogram from './Pictogram.jsx'
import { BUILT_IN_LESSONS } from '../lib/lessons/builtInLessons.js'
import { EXERCISES } from '../lib/exerciseTypes.js'

const builtInPictures = [
  ...EXERCISES.map((exercise) => exercise.emoji),
  ...BUILT_IN_LESSONS.flatMap((lesson) => [
    lesson.emoji,
    ...(lesson.vocabulary ?? []).map((entry) => entry.emoji),
    ...(lesson.questions ?? []).flatMap((question) => [question.picture, question.scene?.object]),
  ]),
].filter(Boolean)

/** Fluent Emoji ne dessine ni les familles composées ni les drapeaux. */
const PICTURES_WITHOUT_ILLUSTRATION = ['👨‍👩‍👧', '🇫🇷']

describe('Pictogram', () => {
  it('shows an illustration for every built-in picture', () => {
    const { container } = render(
      builtInPictures.map((picture, position) => <Pictogram key={position} emoji={picture} />)
    )
    const picturesLeftAsText = [...container.querySelectorAll('.pictogram')]
      .map((element) => element.textContent)
      .filter(Boolean)

    expect([...new Set(picturesLeftAsText)]).toEqual(PICTURES_WITHOUT_ILLUSTRATION)
  })

  it('keeps the emoji itself as the text alternative', () => {
    render(<Pictogram emoji="⚽" />)

    expect(screen.getByRole('img', { name: '⚽' }).getAttribute('src')).toBeTruthy()
  })

  it('shows the plain emoji when there is no illustration for it', () => {
    render(<Pictogram emoji="🦤" />)

    expect(screen.getByText('🦤')).toBeTruthy()
  })

  it('shows the app’s own drawing for every school word, colour and animal', () => {
    const drawnWords = BUILT_IN_LESSONS.filter((lesson) =>
      ['At school', 'Colours', 'Animals'].includes(lesson.title)
    )
      .flatMap((lesson) => lesson.vocabulary)

    expect(drawnWords).toHaveLength(29)
    drawnWords.forEach((entry) => {
      const { unmount } = render(<Pictogram emoji={entry.emoji} />)

      expect(screen.getByRole('img').getAttribute('src'), entry.english).toContain('/drawings/')
      unmount()
    })
  })

  it.each([
    ['My family', ['mother', 'father', 'sister', 'brother', 'grandmother', 'grandfather']],
    ['Food', ['apple', 'banana', 'bread', 'milk', 'water', 'cheese', 'egg', 'cake', 'orange', 'chocolate']],
    ['Clothes', ['shoes', 'trousers', 'dress', 'shirt', 'hat', 'coat', 'socks', 'gloves']],
    ['Where is it?', ['in', 'on', 'under', 'next to', 'box', 'ball']],
    ['Toys and belongings', ['ball', 'doll', 'teddy bear']],
  ])('shows the app’s own drawing for the words of "%s"', (title, words) => {
    const lesson = BUILT_IN_LESSONS.find((candidate) => candidate.title === title)

    words.forEach((word) => {
      const entry = lesson.vocabulary.find((candidate) => candidate.english === word)
      const { unmount } = render(<Pictogram emoji={entry.emoji} />)

      expect(screen.getByRole('img').getAttribute('src'), word).toContain('/drawings/')
      unmount()
    })
  })
})
