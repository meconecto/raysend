import { z } from 'zod'

// El contador de usos vive en rayapps.meconecto.net. Si el portal falla, todo
// sigue igual.
const TOOL_ID = 'raysend'

// Sin portal configurado al compilar, no se hace ningun pedido.
export const portalUrl = (): string | undefined =>
  import.meta.env.VITE_PORTAL_URL || undefined

const Uses = z.object({ total: z.number().int().nonnegative() })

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

export async function loadUses(): Promise<number> {
  return Uses.parse(await request(`/api/usos/${TOOL_ID}`)).total
}

// El aviso no lleva cuerpo: la direccion ya dice que herramienta se uso.
export async function reportUse(): Promise<number> {
  const init = { method: 'POST', keepalive: true }
  return Uses.parse(await request(`/api/usos/${TOOL_ID}`, init)).total
}
