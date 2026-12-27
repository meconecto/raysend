import { z } from 'zod'

// Lo que une a RaySend con apps.meconecto.net: la tira con las otras
// herramientas y el contador de usos. Si el portal falla, todo sigue igual.
const TOOL_ID = 'raysend'
const LINK_DOMAIN = '.meconecto.net'

// Sin portal configurado al compilar, no se hace ningun pedido.
export const portalUrl = (): string | undefined =>
  import.meta.env.VITE_PORTAL_URL || undefined

const text = z.string().trim().min(1).max(120)
const Tool = z.object({
  id: text,
  name: text,
  phrase: text,
  brand: z.literal('ray'),
  url: z.url({ protocol: /^https$/ }),
  icon: z.url({ protocol: /^https$/ }),
})
const Uses = z.object({ total: z.number().int().nonnegative() })

export type Tool = z.infer<typeof Tool>

async function request(path: string, init?: RequestInit): Promise<unknown> {
  const response = await fetch(`${portalUrl()}${path}`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(5000),
    ...init,
  })
  if (!response.ok) throw new Error(`El portal respondió ${response.status}`)
  return response.json()
}

// El catalogo llega de afuera: lo que no tiene la forma esperada se descarta.
export async function loadTools(): Promise<Tool[]> {
  const items = z.array(z.unknown()).parse(await request('/apps.json'))
  const portalOrigin = new URL(portalUrl()!).origin
  return items.flatMap((item) => {
    const { data: tool } = Tool.safeParse(item)
    return tool &&
      tool.id !== TOOL_ID &&
      new URL(tool.url).hostname.endsWith(LINK_DOMAIN) &&
      new URL(tool.icon).origin === portalOrigin
      ? [tool]
      : []
  })
}

export async function loadUses(): Promise<number> {
  return Uses.parse(await request(`/api/usos/${TOOL_ID}`)).total
}

// El aviso no lleva cuerpo: la direccion ya dice que herramienta se uso.
export async function reportUse(): Promise<number> {
  const init = { method: 'POST', keepalive: true }
  return Uses.parse(await request(`/api/usos/${TOOL_ID}`, init)).total
}
