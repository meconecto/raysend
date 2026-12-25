/// <reference types="@testing-library/jest-dom" />
import React from 'react'
import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ConnectionListItem } from '../../src/components/ConnectionListItem'
import { UploaderConnectionStatus } from '../../src/types'
import { TestDownloadConnection } from '../support/providers'

const baseConn = {
  status: UploaderConnectionStatus.Uploading,
  dataConnection: new TestDownloadConnection(),
  uploadingFileName: 'file.txt',
  completedFiles: 1,
  totalFiles: 2,
  currentFileProgress: 0.5,
  browserName: 'Chrome',
  browserVersion: '120',
}

describe('ConnectionListItem', () => {
  it('shows status and progress', () => {
    const { getByText } = render(<ConnectionListItem conn={baseConn} />)
    expect(
      getByText((c, e) => e?.textContent === 'Chrome v120'),
    ).toBeInTheDocument()
    expect(getByText('Archivo actual: 50%')).toBeInTheDocument()
    expect(getByText('Enviando')).toBeInTheDocument()
    expect(getByText('Completados: 1 de 2')).toBeInTheDocument()
  })
})

it.each([
  [UploaderConnectionStatus.Paused, 'En pausa', 'bg-yellow-400'],
  [UploaderConnectionStatus.Done, 'Completado', 'bg-green-500'],
  [UploaderConnectionStatus.Closed, 'Desconectado', 'bg-red-400'],
  [
    UploaderConnectionStatus.InvalidPassword,
    'Contraseña incorrecta',
    'bg-red-400',
  ],
  [UploaderConnectionStatus.Ready, 'Listo para descargar', 'bg-stone-400'],
])('shows the status and color for %s', (status, text, color) => {
  const { getByText, queryByText } = render(
    <ConnectionListItem
      conn={{
        ...baseConn,
        status,
        browserName: 'Firefox',
        browserVersion: '142',
        completedFiles: 2,
      }}
    />,
  )
  expect(getByText(text)).toHaveClass(color)
  expect(getByText('v142')).toBeInTheDocument()
  expect(queryByText(/Archivo actual/)).toBeNull()
})

it('falls back to the generic downloader label when the version is missing', () => {
  const { getByText } = render(
    <ConnectionListItem conn={{ ...baseConn, browserVersion: undefined }} />,
  )
  expect(getByText('Receptor')).toBeInTheDocument()
})
