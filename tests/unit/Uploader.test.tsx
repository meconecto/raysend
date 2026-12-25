import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MessageType } from '../../src/messages'
import Uploader from '../../src/components/Uploader'
import WebRTCProvider from '../../src/components/WebRTCProvider'
import {
  peerService,
  QueryClientProvider,
  testQueryClient,
  TestPeer,
} from '../support/providers'

describe('Uploader', () => {
  it('shows the channel loading state and then the links', async () => {
    const peer = new TestPeer()
    const service = peerService(peer)
    await service.get()
    const onStop = vi.fn()
    const request = async () =>
      Response.json({ longSlug: 'long-name', shortSlug: 'short-name' })
    render(
      <QueryClientProvider client={testQueryClient()}>
        <WebRTCProvider service={service}>
          <Uploader files={[]} password="" onStop={onStop} request={request} />
        </WebRTCProvider>
      </QueryClientProvider>,
    )

    expect(screen.getByText('Creando el enlace...')).toBeInTheDocument()
    expect(
      await screen.findByDisplayValue(/\/download\/short-name$/),
    ).toBeInTheDocument()
    act(() => {
      peer.emit('connection', peer.connection)
    })
    expect(screen.getByText('0 descargando, 1 en total')).toBeInTheDocument()
    expect(screen.getByText('Receptor')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /dejar de compartir/i }))
    expect(onStop).toHaveBeenCalledOnce()
    expect(peer.destroyed).toBe(true)
  })
})

it('shows a channel creation error with the uploader connected', async () => {
  const service = peerService()
  await service.get()
  render(
    <QueryClientProvider client={testQueryClient()}>
      <WebRTCProvider service={service}>
        <Uploader
          files={[]}
          password=""
          onStop={() => {}}
          request={async () => Response.json({}, { status: 503 })}
        />
      </WebRTCProvider>
    </QueryClientProvider>,
  )
  expect(
    await screen.findByText(
      'No se pudo crear el enlace. Recargá la página para probar de nuevo.',
    ),
  ).toBeInTheDocument()
})

it.each([{ shortSlug: 'short' }, { longSlug: 'long' }])(
  'waits for both channel links when the response is %j',
  async (slugs) => {
    const service = peerService()
    await service.get()
    const client = testQueryClient()
    render(
      <QueryClientProvider client={client}>
        <WebRTCProvider service={service}>
          <Uploader
            files={[]}
            password=""
            onStop={() => {}}
            request={async () => Response.json(slugs)}
          />
        </WebRTCProvider>
      </QueryClientProvider>,
    )
    await waitFor(() =>
      expect(client.getQueryData(['uploaderChannel', 'test-peer'])).toEqual(
        slugs,
      ),
    )
    expect(screen.getByText('Creando el enlace...')).toBeInTheDocument()
  },
)

it('shows how far the running downloads are on the logo', async () => {
  const peer = new TestPeer()
  const service = peerService(peer)
  await service.get()
  render(
    <QueryClientProvider client={testQueryClient()}>
      <WebRTCProvider service={service}>
        <Uploader
          files={[new File(['hola'], 'a.txt')]}
          password=""
          onStop={() => {}}
          request={async () => Response.json({ longSlug: 'l', shortSlug: 's' })}
        />
      </WebRTCProvider>
    </QueryClientProvider>,
  )
  await screen.findByLabelText('Enlace')
  expect(screen.queryByLabelText('Transferencia en curso')).toBeNull()
  act(() => {
    peer.emit('connection', peer.connection)
  })
  act(() => {
    peer.connection.emit('data', {
      type: MessageType.RequestInfo,
      browserName: 'Chrome',
      browserVersion: '1',
      osName: 'Linux',
      osVersion: '1',
      mobileVendor: '',
      mobileModel: '',
    })
  })
  act(() => {
    peer.connection.emit('data', {
      type: MessageType.Start,
      fileName: 'a.txt',
      offset: 0,
    })
  })
  expect(
    await screen.findByLabelText('Transferencia en curso'),
  ).toBeInTheDocument()
})
