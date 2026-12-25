import { JSX } from 'react'
import type { ErrorComponentProps } from '@tanstack/react-router'
import Wordmark from './Wordmark'
import ReturnHome from './ReturnHome'
import TitleText from './TitleText'

// Thrown by a page that was refused for asking too often. The message is how
// the page recognises it again after the error has crossed from the server to
// the browser.
export const RATE_LIMITED_MESSAGE =
  'Too many requests. Please wait a moment and try again.'

// Shown when a page fails. Only the rate limit message is shown to the person;
// other errors stay out of sight.
export default function ErrorPage({ error }: ErrorComponentProps): JSX.Element {
  return (
    <div className="flex flex-col items-center space-y-5 py-6 px-4 max-w-xl mx-auto">
      <Wordmark />
      <TitleText>
        {error instanceof Error && error.message === RATE_LIMITED_MESSAGE
          ? 'Hiciste muchos intentos seguidos. Esperá un minuto y probá de nuevo.'
          : 'Algo salió mal. Recargá la página para probar de nuevo.'}
      </TitleText>
      <ReturnHome />
    </div>
  )
}
