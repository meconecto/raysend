import { JSX } from 'react'

const linkClass = 'underline hover:text-stone-100'

export default function Footer(): JSX.Element {
  return (
    <footer className="px-4 pt-6 pb-8 text-center text-sm text-stone-400">
      Hecho sobre{' '}
      <a
        className={linkClass}
        href="https://github.com/kern/filepizza"
        target="_blank"
        rel="noopener noreferrer"
      >
        FilePizza
      </a>
      , de Alex Kern y Neeraj Baid &middot;{' '}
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
