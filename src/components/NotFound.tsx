import { JSX } from 'react'
import Wordmark from './Wordmark'
import ReturnHome from './ReturnHome'
import TitleText from './TitleText'

export default function NotFound(): JSX.Element {
  return (
    <div className="flex flex-col items-center space-y-5 py-6 px-4 max-w-xl mx-auto">
      <Wordmark />
      <TitleText>Este enlace no existe o ya no está disponible.</TitleText>
      <ReturnHome />
    </div>
  )
}
