import React, { JSX } from 'react'
import useClipboard from '../hooks/useClipboard'
import InputLabel from './InputLabel'

export function CopyableInput({
  id,
  label,
  value,
}: {
  id: string
  label: string
  value: string
}): JSX.Element {
  const { hasCopied, onCopy } = useClipboard(value)

  return (
    <div className="flex flex-col w-full">
      <InputLabel>{label}</InputLabel>
      <div className="flex w-full">
        <input
          id={`copyable-input-${id}`}
          aria-label={label}
          className="grow min-w-0 px-3.5 py-2.5 text-base font-semibold border border-r-0 rounded-l-[10px] text-stone-900 dark:text-stone-100 bg-white dark:bg-stone-800 border-stone-300 dark:border-stone-600"
          value={value}
          readOnly
        />
        <button
          className="btn-primary rounded-l-none! px-5 py-2.5"
          onClick={onCopy}
        >
          {hasCopied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
    </div>
  )
}
