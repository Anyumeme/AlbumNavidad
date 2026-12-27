import { useEffect, useRef, useState } from 'react'
import { PantallaBienvenida } from './pages/PantallaBienvenida'
import { PantallaArbol } from './pages/PantallaArbol'
import { AudioPlayer } from './components/AudioPlayer'
import { ModalFoto } from './components/ModalFoto'

function App() {
  const [abierto, setAbierto] = useState(false)
  const [fotoActiva, setFotoActiva] = useState(null)
  const [reproduciendo, setReproduciendo] = useState(false)
  const [volumen, setVolumen] = useState(0.5)

  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volumen
    }
  }, [volumen])

  const handleAbrirAlbum = () => {
    setAbierto(true)
    if (audioRef.current) {
      audioRef.current.volume = volumen
      audioRef.current
        .play()
        .then(() => setReproduciendo(true))
        .catch(() => setReproduciendo(false))
    }
  }

  const handleTogglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (reproduciendo) {
      audio.pause()
      setReproduciendo(false)
    } else {
      audio
        .play()
        .then(() => setReproduciendo(true))
        .catch(() => setReproduciendo(false))
    }
  }

  const handleToggleMute = () => {
    setVolumen((volActual) => (volActual > 0 ? 0 : 0.5))
  }

  const handleCambiarVolumen = (nuevoVolumen) => {
    setVolumen(nuevoVolumen)
  }

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#7f1d1d] via-[#5c0d0d] to-[#2e0505]">
      {/* Imagen de fondo navideña */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fondo-rojo.jpg')" }}
      />
      {/* Overlay rojo oscuro navideño al 55% */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-[#450a0a]/55"
      />

      {/* Audio persistente */}
      <audio
        ref={audioRef}
        src="/audio/navidad.mp3"
        loop
        preload="auto"
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
      />

      {/* Contenedor Mobile-First */}
      <div className="relative z-10 max-w-md mx-auto min-h-screen overflow-x-hidden">
        {!abierto ? (
          <PantallaBienvenida onAbrir={handleAbrirAlbum} />
        ) : (
          <>
            <PantallaArbol onSeleccionarFoto={setFotoActiva} />
            <AudioPlayer
              reproduciendo={reproduciendo}
              volumen={volumen}
              onTogglePlay={handleTogglePlay}
              onToggleMute={handleToggleMute}
              onCambiarVolumen={handleCambiarVolumen}
            />
            <ModalFoto
              foto={fotoActiva}
              onCerrar={() => setFotoActiva(null)}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default App
