import React, { JSX } from 'react'
import TypeBadge from './TypeBadge'
import { formatBytes } from '../utils/format-bytes'

type UploadedFileLike = {
  fileName?: string
  type: string
  size?: number
}

export default function UploadFileList({
  files,
  onRemove,
}: {
  files: UploadedFileLike[]
  onRemove?: (index: number) => void
}): JSX.Element {
  const items = files.map((f: UploadedFileLike, i: number) => (
    <div
      key={f.fileName}
      className={`w-full border-b border-stone-300 dark:border-stone-700 last:border-0`}
    >
      <div className="flex justify-between items-center py-3 pl-4 pr-3">
        <p className="truncate text-base text-stone-800 dark:text-stone-200">
          {f.fileName}
        </p>
        <div className="flex items-center">
          {f.size === undefined ? (
            <TypeBadge type={f.type} />
          ) : (
            <span className="text-sm text-stone-400 whitespace-nowrap px-1">
              {formatBytes(f.size)}
            </span>
          )}
          {onRemove && (
            <button
              onClick={() => onRemove?.(i)}
              className="text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200 pl-3 pr-1 cursor-pointer"
              aria-label={`Quitar ${f.fileName}`}
              title="Quitar"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  ))

  return (
    <div className="w-full border border-stone-300 dark:border-stone-700 rounded-[10px] bg-white dark:bg-stone-800">
      {items}
    </div>
  )
}
