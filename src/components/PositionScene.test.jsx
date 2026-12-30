import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PositionScene from './PositionScene.jsx'

describe('PositionScene', () => {
  it('shows the ball of a colour question as a ball, not as a paint splash', () => {
    render(<PositionScene scene={{ object: '🟢', landmark: 'box', position: 'under' }} />)

    expect(screen.getByRole('img', { name: '🟢' }).getAttribute('src')).toContain('fluent-emoji')
  })

  it('shows the app’s drawing of the other objects', () => {
    render(<PositionScene scene={{ object: '🐶', landmark: 'table', position: 'under' }} />)

    expect(screen.getByRole('img', { name: '🐶' }).getAttribute('src')).toContain('/drawings/dog')
  })
})
