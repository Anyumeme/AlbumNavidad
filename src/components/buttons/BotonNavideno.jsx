export function BotonNavideno({ children, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F6C95E] via-[#FDE68A] to-[#F6C95E] px-8 py-3.5 text-base font-semibold text-[#3b0a0a] shadow-[0_8px_24px_rgba(246,201,94,0.35)] ring-2 ring-[#FDE68A]/50 transition-transform duration-150 hover:brightness-105 active:scale-95 cursor-pointer ${className}`}
    >
      {children}
    </button>
  )
}

