import React, { JSX } from 'react'

export default function CancelButton({
  onClick,
  text = 'Cancelar',
}: {
  onClick: React.MouseEventHandler
  text?: string
}): JSX.Element {
  return (
    <button
      onClick={onClick}
      className="px-5 py-2.5 font-bold cursor-pointer text-stone-700 dark:text-stone-200 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-600 rounded-[10px] hover:bg-stone-50 dark:hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
    >
      {text}
    </button>
  )
}
