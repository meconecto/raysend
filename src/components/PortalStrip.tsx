import { JSX } from 'react'
import { usePortal } from '../hooks/usePortal'

// Los enlaces abren otra pestaña: salir de esta cortaria la transferencia.
export default function PortalStrip(): JSX.Element {
  const { tools, uses } = usePortal()
  return (
    <div className="px-4 pt-6 text-center text-sm text-stone-400 empty:hidden">
      {tools.length > 0 && (
        <nav aria-label="Otras herramientas">
          <ul className="mx-auto flex max-w-56 flex-wrap justify-center gap-1 min-[480px]:max-w-none">
            {tools.map((tool) => (
              <li key={tool.id}>
                <a
                  href={tool.url}
                  title={`${tool.name}: ${tool.phrase}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    width={40}
                    height={40}
                    referrerPolicy="no-referrer"
                    className="rounded-[9px]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {uses !== undefined && (
        <p className="mt-3">
          Usada {uses.toLocaleString('es-AR')} {uses === 1 ? 'vez' : 'veces'}
        </p>
      )}
    </div>
  )
}
