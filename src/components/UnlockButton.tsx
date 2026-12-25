import React, { JSX } from 'react'

export default function UnlockButton({
  onClick,
}: {
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}): JSX.Element {
  return (
    <button onClick={onClick} className="btn-primary px-6 py-2.5">
      Desbloquear
    </button>
  )
}
