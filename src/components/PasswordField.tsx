import React, { JSX, useCallback } from 'react'
import InputLabel from './InputLabel'

export default function PasswordField({
  value,
  onChange,
  isRequired = false,
  isInvalid = false,
}: {
  value: string
  onChange: (v: string) => void
  isRequired?: boolean
  isInvalid?: boolean
}): JSX.Element {
  const handleChange = useCallback(
    function (e: React.ChangeEvent<HTMLInputElement>): void {
      onChange(e.target.value)
    },
    [onChange],
  )

  return (
    <div className="flex flex-col w-full">
      <InputLabel
        hasError={isInvalid}
        tooltip="Quien reciba el enlace va a necesitar esta contraseña para descargar. Si la dejás vacía, alcanza con tener el enlace. El archivo viaja cifrado en los dos casos."
      >
        {isRequired ? 'Contraseña' : 'Contraseña (opcional)'}
      </InputLabel>
      <input
        autoFocus={isRequired}
        aria-label="Contraseña"
        type="password"
        className={`w-full px-3 py-2 border rounded-[10px] ${
          isInvalid
            ? 'border-red-500 dark:border-red-400'
            : 'border-stone-300 dark:border-stone-600'
        } bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100`}
        placeholder="Escribí una contraseña"
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}
