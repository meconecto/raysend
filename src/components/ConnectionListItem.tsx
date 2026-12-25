import React, { JSX } from 'react'
import { UploaderConnection, UploaderConnectionStatus } from '../types'
import ProgressBar from './ProgressBar'

const STATUS_TEXT: Record<UploaderConnectionStatus, string> = {
  [UploaderConnectionStatus.Pending]: 'Conectando',
  [UploaderConnectionStatus.Ready]: 'Listo para descargar',
  [UploaderConnectionStatus.Paused]: 'En pausa',
  [UploaderConnectionStatus.Uploading]: 'Enviando',
  [UploaderConnectionStatus.Done]: 'Completado',
  [UploaderConnectionStatus.Authenticating]: 'Verificando contraseña',
  [UploaderConnectionStatus.InvalidPassword]: 'Contraseña incorrecta',
  [UploaderConnectionStatus.Closed]: 'Desconectado',
}

export function ConnectionListItem({
  conn,
}: {
  conn: UploaderConnection
}): JSX.Element {
  const getStatusColor = (status: UploaderConnectionStatus) => {
    switch (status) {
      case UploaderConnectionStatus.Uploading:
        return 'bg-ray'
      case UploaderConnectionStatus.Paused:
        return 'bg-yellow-400'
      case UploaderConnectionStatus.Done:
        return 'bg-green-500'
      case UploaderConnectionStatus.Closed:
        return 'bg-red-400'
      case UploaderConnectionStatus.InvalidPassword:
        return 'bg-red-400'
      default:
        return 'bg-stone-400'
    }
  }

  return (
    <div className="w-full mt-4">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">
            {conn.browserName && conn.browserVersion ? (
              <>
                {conn.browserName}{' '}
                <span className="text-stone-400">v{conn.browserVersion}</span>
              </>
            ) : (
              'Receptor'
            )}
          </span>
          <span
            className={`px-1.5 py-0.5 text-stone-900 rounded-md transition-colors duration-200 font-bold text-xs ${getStatusColor(
              conn.status,
            )}`}
          >
            {STATUS_TEXT[conn.status]}
          </span>
        </div>

        <div className="text-sm text-stone-500 dark:text-stone-400">
          <div>
            Completados: {conn.completedFiles} de {conn.totalFiles}
          </div>
          {conn.uploadingFileName &&
            conn.status === UploaderConnectionStatus.Uploading && (
              <div>
                Archivo actual: {Math.round(conn.currentFileProgress * 100)}%
              </div>
            )}
        </div>
      </div>
      <ProgressBar
        value={
          conn.completedFiles === conn.totalFiles
            ? 1
            : (conn.completedFiles + conn.currentFileProgress) / conn.totalFiles
        }
        max={1}
      />
    </div>
  )
}
