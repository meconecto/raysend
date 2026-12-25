import { JSX, useState } from 'react'
import CancelButton from './CancelButton'

export default function TermsAcceptance(): JSX.Element {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="flex justify-center">
        <span className="text-sm text-stone-600 dark:text-stone-400">
          Al elegir un archivo aceptás{' '}
          <button
            onClick={() => setShowModal(true)}
            className="underline hover:text-stone-900 dark:hover:text-stone-200 transition-colors duration-200"
            aria-label="Ver las condiciones de uso"
          >
            las condiciones de uso
          </button>
          .
        </span>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg p-8 max-w-md w-full shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="modal-title"
              className="text-xl font-bold mb-4 text-stone-900 dark:text-stone-50"
            >
              Condiciones de uso
            </h2>

            <div className="space-y-4 text-stone-700 dark:text-stone-300">
              <ul className="list-none space-y-3">
                <li className="flex items-start gap-3 px-4 py-2 rounded-lg bg-stone-100 dark:bg-stone-800">
                  <span className="text-base">📤</span>
                  <span className="text-sm">
                    Los archivos van de un navegador al otro y no se guardan en
                    ningún servidor
                  </span>
                </li>
                <li className="flex items-start gap-3 px-4 py-2 rounded-lg bg-stone-100 dark:bg-stone-800">
                  <span className="text-base">✅</span>
                  <span className="text-sm">
                    Compartí solo archivos que tengas derecho a compartir
                  </span>
                </li>
                <li className="flex items-start gap-3 px-4 py-2 rounded-lg bg-stone-100 dark:bg-stone-800">
                  <span className="text-base">🔒</span>
                  <span className="text-sm">
                    Pasale el enlace solo a gente que conozcas
                  </span>
                </li>
                <li className="flex items-start gap-3 px-4 py-2 rounded-lg bg-stone-100 dark:bg-stone-800">
                  <span className="text-base">⚠️</span>
                  <span className="text-sm">
                    No se permite contenido ilegal o dañino
                  </span>
                </li>
              </ul>

              <p className="text-sm">
                Al compartir un archivo confirmás que leíste y aceptás estas
                condiciones.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <CancelButton
                text="Entendido"
                onClick={() => setShowModal(false)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
