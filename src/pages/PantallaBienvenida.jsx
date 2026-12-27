import { Sparkles, Volume2 } from 'lucide-react'
import { BotonNavideno } from '../components/buttons/BotonNavideno'

export function PantallaBienvenida({ onAbrir }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-10 text-center">
      <div className="w-full max-w-[340px] rounded-3xl border border-[#F6C95E]/35 bg-[#3b0a0a]/75 px-6 py-9 shadow-2xl backdrop-blur-md">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#F6C95E]/50 bg-[#5c0d0d]/80 text-[#F6C95E] shadow-lg">
          <Sparkles className="h-8 w-8" />
        </div>

        <h1 className="font-festive text-3xl sm:text-4xl text-[#F6C95E] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
          Álbum Navideño
        </h1>

        <p className="mt-2 text-sm sm:text-base font-medium text-[#FDE68A]">
          Nuestros Árboles ✨
        </p>

        <p className="mt-4 text-xs leading-relaxed text-white/80">
          Descubre cada recuerdo colgado en nuestro árbol con música navideña de fondo.
        </p>

        <div className="mt-7">
          <BotonNavideno onClick={onAbrir} className="w-full">
            <span>Abrir álbum</span>
          </BotonNavideno>
        </div>

        <p className="mt-4 inline-flex items-center justify-center gap-1.5 text-[11px] text-[#FDE68A]/80">
          <Volume2 className="h-3.5 w-3.5" />
          <span>Activa el sonido navideño al entrar</span>
        </p>
      </div>
    </main>
  )
}

