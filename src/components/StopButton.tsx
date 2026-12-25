import React from 'react'

export default function StopButton({
  isDownloading,
  onClick,
}: {
  onClick: React.MouseEventHandler<HTMLButtonElement>
  isDownloading?: boolean
}): React.ReactElement {
  return (
    <button
      className="px-2 py-1 text-sm text-stone-400 hover:text-stone-100 cursor-pointer rounded transition-colors duration-200 flex items-center"
      onClick={onClick}
    >
      <svg
        className="w-3.5 h-3.5 mr-1.5"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="4" width="16" height="16" />
      </svg>
      {isDownloading ? 'Cancelar descarga' : 'Dejar de compartir'}
    </button>
  )
}
