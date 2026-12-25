/// <reference types="@testing-library/jest-dom" />
import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import PasswordField from '../../src/components/PasswordField'

describe('PasswordField', () => {
  it('calls onChange', () => {
    let val = ''
    const { getByPlaceholderText } = render(
      <PasswordField value="" onChange={(v) => (val = v)} />,
    )
    fireEvent.change(getByPlaceholderText('Escribí una contraseña'), {
      target: { value: 'a' },
    })
    expect(val).toBe('a')
  })
})

it('shows the required label and invalid styling', () => {
  const { getByText, getByPlaceholderText } = render(
    <PasswordField value="wrong" onChange={() => {}} isRequired isInvalid />,
  )
  expect(getByText('Contraseña')).toHaveClass('text-red-500')
  expect(getByPlaceholderText(/Escribí una contraseña/)).toHaveClass(
    'border-red-500',
  )
})
