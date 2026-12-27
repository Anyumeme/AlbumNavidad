import { fotos } from '../data/fotos'
import { AdornoFoto } from '../components/buttons/AdornoFoto'

export function PantallaArbol({ onSeleccionarFoto }) {
  return (
    <main className="flex min-h-screen flex-col items-center px-2 pt-5 pb-8">
      <header className="text-center">
        <h1 className="font-festive text-3xl sm:text-4xl text-[#F6C95E] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
          Álbum Navideño
        </h1>
        <p className="mt-1 text-sm sm:text-base font-medium text-[#FDE68A]">
          Nuestros Árboles ✨
        </p>
      </header>

      <section
        aria-label="Árbol de Navidad interactivo con 14 fotos"
        className="relative w-full max-w-[430px] mx-auto mt-2 mb-28"
      >
        <div className="relative w-full">
          <img
            src="/arbol.png"
            alt="Árbol de Navidad"
            className="block w-full h-auto select-none pointer-events-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
          />

          {fotos.map((foto) => (
            <AdornoFoto
              key={foto.id}
              foto={foto}
              onSeleccionar={onSeleccionarFoto}
            />
          ))}

          {/* Galleta de jengibre en el espacio libre superior derecho */}
          <img
            src="/galleta.png"
            alt=""
            aria-hidden="true"
            className="absolute top-2 right-2 w-12 rotate-12 pointer-events-none select-none drop-shadow-lg"
          />

          {/* Santa en T-Rex en la base izquierda del árbol */}
          <img
            src="/santarex.png"
            alt=""
            aria-hidden="true"
            className="absolute -bottom-4 left-0 w-[88px] sm:w-24 pointer-events-none select-none drop-shadow-[0_8px_14px_rgba(0,0,0,0.6)]"
          />

          {/* Dinosaurio con regalo en la base derecha del árbol */}
          <img
            src="/dino-regalo.png"
            alt=""
            aria-hidden="true"
            className="absolute -bottom-3 right-1 w-[74px] sm:w-20 pointer-events-none select-none drop-shadow-[0_8px_14px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Fila de dinosaurios navideños debajo del árbol */}
        <div className="mt-7 flex justify-center px-3">
          <img
            src="/dinospeques.png"
            alt=""
            aria-hidden="true"
            className="w-[88%] max-w-[330px] pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="mt-4 flex justify-center">
          <p className="rounded-full border border-[#F6C95E]/35 bg-[#3b0a0a]/80 px-4 py-1.5 text-center text-xs font-medium text-[#FDE68A] shadow-md backdrop-blur-sm">
            ¡Toca un adorno para abrir la foto! ✨
          </p>
        </div>
      </section>
    </main>
  )
}
