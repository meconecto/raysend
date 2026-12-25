import React, { JSX } from 'react'

export default function TitleText({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <p className="font-display font-bold text-2xl leading-tight text-balance text-center text-stone-800 dark:text-stone-100 max-w-md">
      {children}
    </p>
  )
}
