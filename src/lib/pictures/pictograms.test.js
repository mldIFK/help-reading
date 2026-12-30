import { describe, expect, it } from 'vitest'
import { pictogramFileName, splitIntoPictograms } from './pictograms.js'

describe('splitIntoPictograms', () => {
  it('separates a picture made of several pictograms', () => {
    expect(splitIntoPictograms('👦😀')).toEqual(['👦', '😀'])
  })

  it('keeps a combined pictogram whole', () => {
    expect(splitIntoPictograms('👨‍✈️7️⃣')).toEqual(['👨‍✈️', '7️⃣'])
  })

  it('has nothing to show for a missing picture', () => {
    expect(splitIntoPictograms(undefined)).toEqual([])
    expect(splitIntoPictograms('')).toEqual([])
  })
})

describe('pictogramFileName', () => {
  it('names the file after the code points, ignoring the display variant', () => {
    expect(pictogramFileName('⚽')).toBe('26bd')
    expect(pictogramFileName('☂️')).toBe('2602')
    expect(pictogramFileName('7️⃣')).toBe('37-20e3')
  })
})
