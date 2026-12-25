/// <reference types="@testing-library/jest-dom" />
import React from 'react'
import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Wordmark from '../../src/components/Wordmark'

describe('Wordmark', () => {
  it('shows the big name on the home page', () => {
    const { getByRole } = render(<Wordmark hero />)
    expect(getByRole('heading', { name: 'RaySend' })).toBeInTheDocument()
  })

  it('links home elsewhere', () => {
    const { getByLabelText } = render(<Wordmark />)
    expect(getByLabelText('RaySend, ir al inicio')).toBeInTheDocument()
  })
})
