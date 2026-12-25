import { Link } from '@tanstack/react-router'
import { JSX } from 'react'

export default function ReturnHome(): JSX.Element {
  return (
    <div className="flex justify-center">
      <Link
        to="/"
        className="text-stone-500 dark:text-stone-200 underline hover:text-stone-100"
      >
        Enviar otro archivo
      </Link>
    </div>
  )
}
