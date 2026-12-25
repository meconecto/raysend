import { act, render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it } from 'vitest'
import Spinner, { planeAt } from '../../src/components/Spinner'
import { setTransferProgress } from '../../src/hooks/useTransferProgress'

afterEach(() => act(() => setTransferProgress(null)))

describe('Spinner', () => {
  it('shows the logo only on the home page when nothing is moving', () => {
    const { container, rerender } = render(<Spinner />)
    expect(container).toBeEmptyDOMElement()
    rerender(<Spinner hero />)
    expect(screen.getByLabelText('Logo de RaySend')).toBeInTheDocument()
    expect(renderToStaticMarkup(<Spinner />)).toBe('')
  })

  it('moves the plane while a transfer is running', () => {
    render(<Spinner />)
    const plane = () =>
      screen
        .getByLabelText('Transferencia en curso')
        .querySelector('g')!
        .getAttribute('transform')
    act(() => setTransferProgress(0))
    const start = plane()
    act(() => setTransferProgress(0.5))
    expect(plane()).not.toBe(start)
  })

  it('flies from the left R to the right one, level at the top', () => {
    expect(planeAt(0)).toMatchObject({ x: 262, y: 205 })
    expect(planeAt(1)).toMatchObject({ x: 738, y: 205 })
    expect(planeAt(0.5).x).toBe(500)
    expect(planeAt(0.5).angle).toBeCloseTo(0)
  })
})
