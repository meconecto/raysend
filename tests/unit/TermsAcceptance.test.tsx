/// <reference types="@testing-library/jest-dom" />
import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import TermsAcceptance from '../../src/components/TermsAcceptance'

describe('TermsAcceptance', () => {
  it('opens modal', () => {
    const { getByText } = render(<TermsAcceptance />)
    fireEvent.click(getByText('las condiciones de uso'))
    expect(getByText('Condiciones de uso')).toBeInTheDocument()
  })
})

it('keeps the dialog open on content clicks and closes with either dismissal', () => {
  const { getByRole, queryByRole } = render(<TermsAcceptance />)
  const open = getByRole('button', { name: 'Ver las condiciones de uso' })
  fireEvent.click(open)
  fireEvent.click(getByRole('heading', { name: 'Condiciones de uso' }))
  expect(getByRole('dialog')).toBeInTheDocument()
  fireEvent.click(getByRole('button', { name: 'Entendido' }))
  expect(queryByRole('dialog')).toBeNull()

  fireEvent.click(open)
  fireEvent.click(getByRole('dialog'))
  expect(queryByRole('dialog')).toBeNull()
})
