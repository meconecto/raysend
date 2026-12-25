import { JSX } from 'react'

export const RAY = '#29abe2'
export const SEND = '#ff9100'

// La R de Raydencio. La celeste es la misma, espejada.
const R_PATH =
  'M515 245H637C711 245 769 303 769 375C769 410 755 438 737 464L700 514L922 709L690 693L615 626L565 693H515V525L623 384C580 384 530 384 515 381Z'

export function DoubleR(): JSX.Element {
  return (
    <>
      <path fill={SEND} d={R_PATH} />
      <path fill={RAY} transform="translate(1000) scale(-1 1)" d={R_PATH} />
    </>
  )
}

// Avion de papel con la punta en 0,0, apuntando arriba a la derecha.
export function Plane({ fold = true }: { fold?: boolean }): JSX.Element {
  return (
    <>
      <path d="M0 0L-407 167L-282 243Z" />
      <path d="M0 0L-255 270L-187 448Z" />
      {fold && <path d="M-292 279L-282 395L-232 345L-262 271Z" opacity=".6" />}
    </>
  )
}

export function RaySendText({ className }: { className: string }): JSX.Element {
  return (
    <span className={`font-display font-extrabold leading-none ${className}`}>
      <span className="text-ray">RAY</span>
      <span className="text-send">SEND</span>
    </span>
  )
}

// Version para tamanos chicos: estela continua y gruesa.
export function SmallLogo(): JSX.Element {
  return (
    <svg viewBox="60 100 880 700" className="h-9 w-auto" aria-hidden="true">
      <g transform="translate(75 180) scale(.85)">
        <DoubleR />
        <path
          d="M270 185C300 50 400 -5 510 0"
          fill="none"
          stroke="#fff"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <g fill="#fff" transform="translate(835 175) rotate(78) scale(.7)">
          <Plane fold={false} />
        </g>
      </g>
    </svg>
  )
}
