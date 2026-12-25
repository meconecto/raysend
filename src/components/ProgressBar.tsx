import React, { JSX } from 'react'

export default function ProgressBar({
  value,
  max,
}: {
  value: number
  max: number
}): JSX.Element {
  const percentage = (value / max) * 100
  const isComplete = value === max

  return (
    <div id="progress-bar" className="w-full flex items-center gap-3">
      <div className="grow h-2.5 bg-stone-700 rounded-full overflow-hidden">
        <div
          id="progress-bar-fill"
          className={`h-full rounded-full ${
            isComplete ? 'bg-green-500' : 'bg-ray'
          } transition-all duration-300 ease-in-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span
        id="progress-percentage"
        className="font-display font-extrabold text-xl tabular-nums min-w-14 text-right"
      >
        {Math.round(percentage)}%
      </span>
    </div>
  )
}
