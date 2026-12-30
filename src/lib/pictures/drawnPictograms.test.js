import { describe, expect, it } from 'vitest'
import { findDrawingName } from './drawnPictograms.js'

describe('findDrawingName', () => {
  it('gives the drawing that replaces a school object or an animal', () => {
    expect(findDrawingName('🖊️')).toBe('pen')
    expect(findDrawingName('🐑')).toBe('sheep')
    expect(findDrawingName('🦆')).toBe('duck')
  })

  it('gives the drawing of a relative, a food, a garment and a position', () => {
    expect(findDrawingName('👵')).toBe('grandmother')
    expect(findDrawingName('🧀')).toBe('cheese')
    expect(findDrawingName('🧤')).toBe('gloves')
    expect(findDrawingName('↔️')).toBe('next-to')
  })

  it('recognises a pictogram typed without its display variant', () => {
    expect(findDrawingName('✏')).toBe('pencil')
  })

  it('shows a colour as a paint splash', () => {
    expect(findDrawingName('🟢')).toBe('green')
  })

  it('keeps a colour circle round when it stands for a ball', () => {
    expect(findDrawingName('🟢', { isBall: true })).toBeUndefined()
    expect(findDrawingName('🐶', { isBall: true })).toBe('dog')
  })

  it('has no drawing for the other pictograms', () => {
    expect(findDrawingName('👶')).toBeUndefined()
    expect(findDrawingName(undefined)).toBeUndefined()
  })
})
