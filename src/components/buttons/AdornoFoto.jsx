export function AdornoFoto({ foto, onSeleccionar }) {
  const esPolaroid = foto.tipo === 'polaroid'

  return (
    <button
      type="button"
      onClick={() => onSeleccionar(foto)}
      aria-label={`Abrir ${foto.titulo}`}
      style={{ top: foto.top, left: foto.left }}
      className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-200 hover:z-20 hover:scale-110 active:scale-110 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6C95E] focus-visible:rounded-lg ${foto.rotacion}`}
    >
      {/* Aro dorado y gancho/lazo rojo del adorno */}
      <span className="flex flex-col items-center -mb-1 z-10 pointer-events-none">
        <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#F6C95E] bg-transparent shadow-sm" />
        <span className="h-1.5 w-3 rounded-t-sm bg-[#DC2626] border-t border-[#F6C95E]/70 -mt-0.5 shadow-sm" />
      </span>

      {esPolaroid ? (
        <span className="relative block w-11 rounded-[2px] bg-[#FFFFFF] p-1 pb-2.5 shadow-xl ring-1 ring-black/15">
          <img
            src={foto.src}
            alt={foto.titulo}
            loading="lazy"
            className="block h-10 w-9 rounded-[1px] bg-neutral-200 object-cover"
          />
          <span className="pointer-events-none absolute inset-x-0.5 bottom-0.5 truncate text-center text-[6px] font-medium leading-none text-[#262626]">
            {foto.titulo}
          </span>
        </span>
      ) : (
        <span className="relative block h-11 w-11 overflow-hidden rounded-full border-2 border-[#F6C95E] bg-[#5c0d0d] shadow-lg">
          <img
            src={foto.src}
            alt={foto.titulo}
            loading="lazy"
            className="block h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/30 via-transparent to-black/25" />
        </span>
      )}
    </button>
  )
}

