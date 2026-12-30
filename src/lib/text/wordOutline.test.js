import { describe, expect, it } from 'vitest'
import { buildWordOutline } from './wordOutline.js'

describe('buildWordOutline', () => {
  it('hides every letter but keeps the space between two words', () => {
    expect(buildWordOutline('next to', 0)).toBe('____ __')
  })

  it('counts the hints in letters, not in spaces or hyphens', () => {
    expect(buildWordOutline('next to', 5)).toBe('next t_')
    expect(buildWordOutline('non-living', 4)).toBe('non-l_____')
  })

  it('shows the whole word once every letter was asked', () => {
    expect(buildWordOutline('cat', 9)).toBe('cat')
  })

  it('has nothing to outline for a missing word', () => {
    expect(buildWordOutline(undefined, 2)).toBe('')
  })
})
