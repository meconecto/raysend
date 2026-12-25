import { JSX } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import Wordmark from '../components/Wordmark'
import TitleText from '../components/TitleText'
import SubtitleText from '../components/SubtitleText'
import ReturnHome from '../components/ReturnHome'

export const Route = createFileRoute('/reported')({
  component: ReportedPage,
})

export function ReportedPage(): JSX.Element {
  return (
    <div className="flex flex-col items-center space-y-5 py-6 px-4 max-w-xl mx-auto">
      <Wordmark />

      <TitleText>Este envío fue denunciado y se cortó</TitleText>
      <SubtitleText>
        Alguien avisó que no cumplía las condiciones de uso. El enlace ya no
        funciona.
      </SubtitleText>
      <ReturnHome />
    </div>
  )
}
