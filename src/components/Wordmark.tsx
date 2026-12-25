import { JSX } from 'react'
import { RaySendText, SmallLogo } from './Logo'

// "hero" es el nombre grande debajo del logo, para la pagina de inicio. En el
// resto de las pantallas va el logo chico, que lleva al inicio.
export default function Wordmark({
  hero = false,
}: {
  hero?: boolean
}): JSX.Element {
  if (hero) {
    return (
      <h1 aria-label="RaySend">
        <RaySendText className="text-4xl" />
      </h1>
    )
  }
  return (
    <a
      href="/"
      aria-label="RaySend, ir al inicio"
      className="flex items-center gap-2 self-start"
    >
      <SmallLogo />
      <RaySendText className="text-xl" />
    </a>
  )
}
