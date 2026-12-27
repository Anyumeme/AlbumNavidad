const VARIANTES = {
  dorado:
    'bg-[#F6C95E] text-[#3b0a0a] shadow-md shadow-black/40 hover:bg-[#FDE68A]',
  oscuro:
    'bg-[#5c0d0d]/80 text-[#FDE68A] border border-[#F6C95E]/35 hover:bg-[#7f1d1d]/80',
  modal:
    'bg-[#3b0a0a]/85 text-[#FDE68A] border border-[#F6C95E]/50 shadow-lg backdrop-blur-sm hover:bg-[#5c0d0d]',
}

export function BotonIcono({
  children,
  onClick,
  ariaLabel,
  variante = 'oscuro',
  className = 'h-10 w-10',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded-full transition-transform duration-150 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6C95E] ${VARIANTES[variante] || VARIANTES.oscuro} ${className}`}
    >
      {children}
    </button>
  )
}

