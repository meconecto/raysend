import { readFileSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import Footer from '../../src/components/Footer'

it('links to the licenses, which keep the FilePizza notice, and to the code', () => {
  render(<Footer />)
  expect(screen.getByRole('link', { name: 'Licencias' })).toHaveAttribute(
    'href',
    '/licencias.txt',
  )
  expect(readFileSync('public/licencias.txt', 'utf8')).toContain(
    'Copyright (c) 2015, Alex Kern',
  )
  expect(screen.getByRole('link', { name: 'Código' })).toHaveAttribute(
    'href',
    'https://github.com/meconecto/raysend',
  )
})
