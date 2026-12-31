import { JSX } from 'react'
import { useUses } from '../hooks/useUses'
import { DoubleR } from './Logo'

// El enlace abre otra pestaña: salir de esta cortaria la transferencia.
export default function PortalFooter(): JSX.Element {
  const uses = useUses()
  return (
    <div className="px-4 pt-6 text-center text-sm text-stone-400">
      <a
        href="https://rayapps.meconecto.net/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="RayApps, ver todas las herramientas"
        className="inline-flex min-h-12 items-center gap-2.5 px-2 py-1"
      >
        <svg viewBox="70 237 860 480" className="w-[46px]" aria-hidden="true">
          <DoubleR />
        </svg>
        <span className="font-display text-[1.375rem] leading-none font-extrabold">
          <span className="text-ray">RAY</span>
          <span className="text-send">APPS</span>
        </span>
      </a>
      {uses !== undefined && (
        <p className="mt-1.5">
          Usada {uses.toLocaleString('es-AR')} {uses === 1 ? 'vez' : 'veces'}
        </p>
      )}
    </div>
  )
}
