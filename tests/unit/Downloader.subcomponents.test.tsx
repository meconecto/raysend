/// <reference types="@testing-library/jest-dom" />
import { TestRouter } from '../support/providers'
import React from 'react'
import { render, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import {
  ConnectingToUploader,
  DownloadComplete,
  DownloadInProgress,
  ReadyToDownload,
  PasswordEntry,
} from '../../src/components/Downloader'

const files = [{ fileName: 'a.txt', size: 1, type: 'text/plain' }]

describe('Downloader subcomponents', () => {
  it('ConnectingToUploader shows troubleshooting', async () => {
    const { getByText } = render(
      <ConnectingToUploader showTroubleshootingAfter={0} />,
      { wrapper: TestRouter },
    )
    await waitFor(() => {
      expect(getByText('¿No conecta?')).toBeInTheDocument()
    })
  })

  it('DownloadComplete lists files', () => {
    const { getByText } = render(
      <DownloadComplete filesInfo={files} bytesDownloaded={1} totalSize={1} />,
      { wrapper: TestRouter },
    )
    expect(getByText('Descargaste 1 archivo')).toBeInTheDocument()
  })

  it('DownloadInProgress shows stop button', () => {
    const { getByText } = render(
      <DownloadInProgress
        filesInfo={files}
        bytesDownloaded={0}
        totalSize={1}
        onStop={() => {}}
      />,
    )
    expect(getByText('Cancelar descarga')).toBeInTheDocument()
  })

  it('ReadyToDownload shows start button', () => {
    const { getByText } = render(
      <ReadyToDownload filesInfo={files} onStart={() => {}} />,
    )
    expect(getByText('Descargar')).toBeInTheDocument()
  })

  it('PasswordEntry submits value', () => {
    let submitted = ''
    const { getByPlaceholderText, getByText } = render(
      <PasswordEntry errorMessage={null} onSubmit={(v) => (submitted = v)} />,
    )
    fireEvent.change(getByPlaceholderText('Escribí una contraseña'), {
      target: { value: 'secret' },
    })
    fireEvent.submit(getByText('Desbloquear'))
    expect(submitted).toBe('secret')
  })
})
