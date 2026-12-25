import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Footer from '../../src/components/Footer'

it('credits FilePizza and links to the code', () => {
  render(<Footer />)
  expect(screen.getByRole('link', { name: 'FilePizza' })).toHaveAttribute(
    'href',
    'https://github.com/kern/filepizza',
  )
  expect(screen.getByRole('link', { name: 'Código' })).toHaveAttribute(
    'href',
    'https://github.com/meconecto/raysend',
  )
})
