import { useSyncExternalStore } from 'react'

// Cuanto avanzo la transferencia en curso (0 a 1), o null si no hay ninguna.
// Lo escribe quien transfiere y lo lee el logo, que mueve el avion.
let progress: number | null = null
const listeners = new Set<() => void>()

export function setTransferProgress(value: number | null): void {
  progress = value
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useTransferProgress(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => progress,
    () => null,
  )
}
