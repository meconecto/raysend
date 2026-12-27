import { JSX } from 'react'

const linkClass = 'underline hover:text-stone-100'

// La licencia de FilePizza pide conservar su aviso: esta en licencias.txt.
export default function Footer(): JSX.Element {
  return (
    <footer className="px-4 pt-6 pb-8 text-center text-sm text-stone-400">
      <a className={linkClass} href="/licencias.txt" target="_blank">
        Licencias
      </a>{' '}
      &middot;{' '}
      <a
        className={linkClass}
        href="https://github.com/meconecto/raysend"
        target="_blank"
        rel="noopener noreferrer"
      >
        Código
      </a>
    </footer>
  )
}
