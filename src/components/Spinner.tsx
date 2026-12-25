import { JSX } from 'react'
import { useTransferProgress } from '../hooks/useTransferProgress'
import { DoubleR, Plane } from './Logo'

// Vuelo del avion, de la R celeste a la naranja: una curva de Bezier. La misma
// se dibuja y se calcula, para no depender de medir el SVG en el navegador.
const P = [
  [262, 205],
  [310, -20],
  [690, -20],
  [738, 205],
] as const
const ARC = `M${P[0]}C${P[1]} ${P[2]} ${P[3]}`

export function planeAt(t: number): { x: number; y: number; angle: number } {
  const u = 1 - t
  const at = (i: 0 | 1) =>
    u ** 3 * P[0][i] +
    3 * u * u * t * P[1][i] +
    3 * u * t * t * P[2][i] +
    t ** 3 * P[3][i]
  const slope = (i: 0 | 1) =>
    u * u * (P[1][i] - P[0][i]) +
    2 * u * t * (P[2][i] - P[1][i]) +
    t * t * (P[3][i] - P[2][i])
  return {
    x: at(0),
    y: at(1),
    angle: (Math.atan2(slope(1), slope(0)) * 180) / Math.PI,
  }
}

function FlightLogo({ progress }: { progress: number }): JSX.Element {
  const { x, y, angle } = planeAt(progress)
  // La estela, partida en puntos hasta donde llego el avion.
  const steps = Math.max(1, Math.round(progress * 40))
  const trail = Array.from({ length: steps + 1 }, (_, i) => {
    const point = planeAt((progress * i) / steps)
    return `${point.x.toFixed(1)},${point.y.toFixed(1)}`
  }).join(' ')

  return (
    <svg
      viewBox="60 -30 880 755"
      className="w-[260px] max-w-full"
      role="img"
      aria-label="Transferencia en curso"
    >
      <DoubleR />
      <path
        d={ARC}
        fill="none"
        stroke="var(--color-stone-600)"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray="2 40"
      />
      <polyline
        points={trail}
        fill="none"
        stroke="#fff"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g
        fill="#fff"
        transform={`translate(${x} ${y}) rotate(${angle + 45}) scale(.34) translate(200 -200)`}
      >
        <Plane />
      </g>
    </svg>
  )
}

// Reemplaza a la pizza de FilePizza y conserva su nombre para que las
// actualizaciones se fusionen facil. Con "hero" muestra siempre el logo; sin
// el, solo aparece mientras se transfiere.
export default function Spinner({
  hero = false,
}: {
  hero?: boolean
}): JSX.Element | null {
  const progress = useTransferProgress()
  if (progress !== null) return <FlightLogo progress={progress} />
  if (!hero) return null

  return (
    <svg
      viewBox="120 90 760 700"
      className="w-[180px]"
      role="img"
      aria-label="Logo de RaySend"
    >
      <g transform="translate(90 175) scale(.82)">
        <DoubleR />
        <path
          d="M290 195C340 40 470 -20 580 15"
          fill="none"
          stroke="#fff"
          strokeWidth="24"
          strokeLinecap="round"
          strokeDasharray="42 44"
        />
        <g fill="#fff" transform="translate(800 150) rotate(78) scale(.52)">
          <Plane />
        </g>
      </g>
    </svg>
  )
}
