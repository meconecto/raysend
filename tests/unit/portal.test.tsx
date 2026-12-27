import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import PortalStrip from '../../src/components/PortalStrip'
import Uploader from '../../src/components/Uploader'
import WebRTCProvider from '../../src/components/WebRTCProvider'
import { MessageType } from '../../src/messages'
import { loadTools } from '../../src/portal'
import {
  peerService,
  QueryClientProvider,
  TestDownloadConnection,
  testQueryClient,
  TestPeer,
} from '../support/providers'

const portal = 'https://apps.meconecto.net'
const tool = {
  id: 'raypass',
  name: 'RayPass',
  phrase: 'Creá contraseñas',
  brand: 'ray',
  url: 'https://raypass.meconecto.net',
  icon: `${portal}/iconos/raypass.svg`,
}

let catalog: unknown
let total: number
let status: number
const request = vi.fn(async (url: string, init: RequestInit) => {
  if (url.endsWith('/apps.json')) return Response.json(catalog, { status })
  if (init.method === 'POST') total++
  return Response.json({ total }, { status })
})
const posts = () =>
  request.mock.calls.filter(([, init]) => init.method === 'POST')

beforeEach(() => {
  catalog = [tool]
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

function renderStrip() {
  return render(
    <QueryClientProvider client={testQueryClient()}>
      <PortalStrip />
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
      <PortalStrip />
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

it('links the other tools in a new tab and shows the uses', async () => {
  renderStrip()
  const link = await screen.findByRole('link', { name: 'RayPass' })
  expect(link).toHaveAttribute('href', tool.url)
  expect(link).toHaveAttribute('target', '_blank')
  expect(await screen.findByText('Usada 1.233 veces')).toBeInTheDocument()
})

it('uses the singular for one use', async () => {
  total = 1
  renderStrip()
  expect(await screen.findByText('Usada 1 vez')).toBeInTheDocument()
})

it('drops itself and every entry it does not trust', async () => {
  catalog = [
    { ...tool, id: 'raysend' },
    { ...tool, brand: 'into' },
    { ...tool, url: 'javascript:alert(1)' },
    { ...tool, url: 'https://meconecto.net.malo.example' },
    { ...tool, icon: 'https://malo.example/icono.svg' },
    null,
    tool,
  ]
  expect(await loadTools()).toEqual([tool])
})

it('shows nothing when the portal fails', async () => {
  status = 503
  const { container } = renderStrip()
  await act(async () => {})
  expect(request).toHaveBeenCalledTimes(2)
  expect(container.firstChild).toBeEmptyDOMElement()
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
