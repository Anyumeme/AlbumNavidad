import { useEffect } from 'react'
import { X } from 'lucide-react'
import { BotonIcono } from './buttons/BotonIcono'

export function ModalFoto({ foto, onCerrar }) {
  useEffect(() => {
    if (!foto) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCerrar()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [foto, onCerrar])

  if (!foto) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Foto navideña ${foto.id}`}
      onClick={onCerrar}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
    >
      <BotonIcono
        variante="modal"
        onClick={(e) => {
          e.stopPropagation()
          onCerrar()
        }}
        ariaLabel="Cerrar foto"
        className="fixed top-5 right-5 z-10 h-11 w-11"
      >
        <X className="h-5 w-5" />
      </BotonIcono>

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full max-w-full items-center justify-center"
      >
        <img
          src={foto.src}
          alt={`Foto navideña ${foto.id}`}
          className="max-h-[85vh] max-w-full rounded-xl border border-[#F6C95E]/30 object-contain shadow-2xl"
        />
      </div>
    </div>
  )
}
