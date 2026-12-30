import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import VocabularyPicture from './VocabularyPicture.jsx'
import { BUILT_IN_LESSONS } from '../lib/lessons/builtInLessons.js'

const drawnEntries = BUILT_IN_LESSONS.flatMap((lesson) => lesson.vocabulary ?? []).filter(
  (entry) => entry.drawing
)

describe('VocabularyPicture', () => {
  it('shows a drawing for every built-in word that asks for one', () => {
    expect(drawnEntries.length).toBeGreaterThan(0)

    drawnEntries.forEach((entry) => {
      const { unmount } = render(<VocabularyPicture entry={entry} fallbackEmoji="🔤" />)

      expect(screen.getByRole('img', { name: entry.english }).getAttribute('src')).toBeTruthy()
      unmount()
    })
  })

  it('has a drawing for the aunt and the uncle of the family lesson', () => {
    expect(drawnEntries.map((entry) => entry.english)).toEqual(
      expect.arrayContaining(['aunt', 'uncle'])
    )
  })

  it('shows the emoji of a word without drawing', () => {
    render(<VocabularyPicture entry={{ english: 'ball', emoji: '⚽' }} fallbackEmoji="🔤" />)

    expect(screen.getByRole('img', { name: '⚽' })).toBeTruthy()
  })

  it('falls back when the word has no picture at all, or an unknown drawing', () => {
    render(<VocabularyPicture entry={{ english: 'zip', drawing: 'unknown' }} fallbackEmoji="🔤" />)

    expect(screen.getByRole('img', { name: '🔤' })).toBeTruthy()
  })
})
