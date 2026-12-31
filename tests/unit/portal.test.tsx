import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import PortalFooter from '../../src/components/PortalFooter'
import Uploader from '../../src/components/Uploader'
import WebRTCProvider from '../../src/components/WebRTCProvider'
import { MessageType } from '../../src/messages'
import {
  peerService,
  QueryClientProvider,
  TestDownloadConnection,
  testQueryClient,
  TestPeer,
} from '../support/providers'

const portal = 'https://rayapps.meconecto.net'
let total: number
let status: number
const request = vi.fn(async (_url: string, init: RequestInit) => {
  if (init.method === 'POST') total++
  return Response.json({ total }, { status })
})
const posts = () =>
  request.mock.calls.filter(([, init]) => init.method === 'POST')

beforeEach(() => {
  total = 1233
  status = 200
  request.mockClear()
  vi.stubEnv('VITE_PORTAL_URL', portal)
  vi.stubGlobal('fetch', request)
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

function renderFooter() {
  return render(
    <QueryClientProvider client={testQueryClient()}>
      <PortalFooter />
    </QueryClientProvider>,
  )
}

async function renderUploader() {
  const peer = new TestPeer()
  const service = peerService(peer)
  await service.get()
  render(
    <QueryClientProvider client={testQueryClient()}>
      <WebRTCProvider service={service}>
        <Uploader
          files={[]}
          password=""
          onStop={() => {}}
          request={async () => Response.json({ longSlug: 'l', shortSlug: 's' })}
        />
      </WebRTCProvider>
      <PortalFooter />
    </QueryClientProvider>,
  )
  await screen.findByLabelText('Enlace')
  const connect = () => {
    const connection = new TestDownloadConnection()
    act(() => void peer.emit('connection', connection))
    act(
      () =>
        void connection.emit('data', {
          type: MessageType.RequestInfo,
          browserName: 'Chrome',
          browserVersion: '1',
          osName: 'Linux',
          osVersion: '1',
          mobileVendor: '',
          mobileModel: '',
        }),
    )
    return () =>
      act(async () => {
        connection.emit('data', { type: MessageType.Done })
      })
  }
  return connect
}

it('links to the portal in a new tab and shows the uses', async () => {
  renderFooter()
  const link = screen.getByRole('link', { name: /^RayApps/ })
  expect(link).toHaveAttribute('href', `${portal}/`)
  expect(link).toHaveAttribute('target', '_blank')
  expect(await screen.findByText('Usada 1.233 veces')).toBeInTheDocument()
})

it('uses the singular for one use', async () => {
  total = 1
  renderFooter()
  expect(await screen.findByText('Usada 1 vez')).toBeInTheDocument()
})

it('keeps the link and hides the uses when the portal fails', async () => {
  status = 503
  renderFooter()
  await act(async () => {})
  expect(request).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('link', { name: /^RayApps/ })).toBeInTheDocument()
  expect(screen.queryByText(/Usada/)).not.toBeInTheDocument()
})

it('counts a delivery once, however many people download it', async () => {
  const connect = await renderUploader()
  const finishFirst = connect()
  const finishSecond = connect()
  expect(posts()).toHaveLength(0)
  await finishFirst()
  expect(await screen.findByText('Usada 1.234 veces')).toBeInTheDocument()
  await finishSecond()
  expect(posts()).toHaveLength(1)
  const [url, init] = posts()[0]
  expect(url).toBe(`${portal}/api/usos/raysend`)
  expect(init.body).toBeUndefined()
  expect(init).toMatchObject({
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  })
})

it('keeps working when the use cannot be reported', async () => {
  const finish = (await renderUploader())()
  await screen.findByText('Usada 1.233 veces')
  status = 503
  await finish()
  expect(posts()).toHaveLength(1)
  expect(screen.getByText('Usada 1.233 veces')).toBeInTheDocument()
})

it('asks nothing without a portal', async () => {
  vi.stubEnv('VITE_PORTAL_URL', '')
  const finish = (await renderUploader())()
  await finish()
  expect(request).not.toHaveBeenCalled()
})
