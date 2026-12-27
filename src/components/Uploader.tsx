import React, { JSX, useCallback, useEffect } from 'react'
import { UploadedFile, UploaderConnectionStatus } from '../types'
import { useWebRTCPeer } from './WebRTCProvider'
import { QRCode } from 'react-qr-code'
import Loading from './Loading'
import Spinner from './Spinner'
import StopButton from './StopButton'
import { useUploaderChannel } from '../hooks/useUploaderChannel'
import { useUploaderConnections } from '../hooks/useUploaderConnections'
import { CopyableInput } from './CopyableInput'
import { ConnectionListItem } from './ConnectionListItem'
import { ErrorMessage } from './ErrorMessage'
import { useReportUse } from '../hooks/usePortal'
import { setTransferProgress } from '../hooks/useTransferProgress'

const QR_CODE_SIZE = 104

export default function Uploader({
  files,
  password,
  onStop,
  request,
}: {
  files: UploadedFile[]
  password: string
  onStop: () => void
  request?: typeof fetch
}): JSX.Element {
  const { peer, stop } = useWebRTCPeer()
  const { isLoading, error, longURL, shortURL } = useUploaderChannel(
    peer.id,
    undefined,
    request,
  )
  const connections = useUploaderConnections(peer, files, password)

  const handleStop = useCallback(() => {
    stop()
    onStop()
  }, [stop, onStop])

  const active = connections.filter(
    (conn) => conn.status === UploaderConnectionStatus.Uploading,
  )
  // Con varias descargas a la vez, el avion muestra el promedio.
  const progress = active.length
    ? active.reduce(
        (sum, conn) =>
          sum +
          (conn.completedFiles + conn.currentFileProgress) / conn.totalFiles,
        0,
      ) / active.length
    : null

  useEffect(() => {
    setTransferProgress(progress)
    return () => setTransferProgress(null)
  }, [progress])

  // Un envio cuenta como un uso cuando llega completo por primera vez, aunque
  // despues lo descarguen mas personas.
  const delivered = connections.some(
    (conn) => conn.status === UploaderConnectionStatus.Done,
  )
  const report = useReportUse()

  useEffect(() => {
    if (delivered) report()
  }, [delivered, report])

  if (error) {
    return <ErrorMessage message={error.message} />
  }

  if (isLoading || !longURL || !shortURL) {
    return <Loading text="Creando el enlace..." />
  }

  return (
    <>
      <CopyableInput id="short-url" label="Enlace" value={shortURL} />
      <div className="flex w-full items-center gap-4">
        <div className="flex-none bg-white p-2 rounded-lg">
          <QRCode value={shortURL} size={QR_CODE_SIZE} />
        </div>
        <p className="text-base text-stone-400">
          <strong className="block text-stone-100">
            No cierres esta pestaña.
          </strong>
          El archivo sale de tu dispositivo: si la cerrás, la descarga se corta.
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-700 w-full">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold font-display text-stone-100">
            {active.length} descargando, {connections.length} en total
          </h2>
          <StopButton onClick={handleStop} />
        </div>
        <div className="flex justify-center">
          <Spinner />
        </div>
        {connections.map((conn, i) => (
          <ConnectionListItem key={i} conn={conn} />
        ))}
      </div>
    </>
  )
}
