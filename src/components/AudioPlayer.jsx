import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { BotonIcono } from './buttons/BotonIcono'

export function AudioPlayer({
  reproduciendo,
  volumen,
  onTogglePlay,
  onToggleMute,
  onCambiarVolumen,
}) {
  const porcentaje = Math.round(volumen * 100)
  const estaSilenciado = volumen === 0

  return (
    <aside
      aria-label="Reproductor de música navideña"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-[380px] rounded-2xl border border-[#F6C95E]/40 bg-[#3b0a0a]/85 px-4 py-2.5 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-center gap-3">
        <BotonIcono
          variante="dorado"
          onClick={onTogglePlay}
          ariaLabel={reproduciendo ? 'Pausar música' : 'Reproducir música'}
          className="h-11 w-11 shrink-0"
        >
          {reproduciendo ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="h-5 w-5 translate-x-0.5 fill-current" />
          )}
        </BotonIcono>

        <BotonIcono
          variante="oscuro"
          onClick={onToggleMute}
          ariaLabel={estaSilenciado ? 'Restaurar volumen al 50%' : 'Silenciar música'}
          className="h-9 w-9 shrink-0"
        >
          {estaSilenciado ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </BotonIcono>

        <div className="flex flex-1 items-center gap-2.5">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volumen}
            onChange={(e) => onCambiarVolumen(parseFloat(e.target.value))}
            aria-label="Control de volumen"
            className="h-2.5 w-full cursor-pointer accent-[#F6C95E]"
          />
          <span className="w-9 shrink-0 text-right text-xs font-medium tabular-nums text-[#FDE68A]">
            {porcentaje}%
          </span>
        </div>
      </div>
    </aside>
  )
}

