import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Poster } from './components/Poster'
import { Resumen } from './components/Resumen'
import { Ceremonia } from './components/Ceremonia'
import { MarcaAgua } from './components/MarcaAgua'
import { resolverInvitacion } from './config/invitacion'
import { celebrar } from './lib/confeti'

type Vista = 'portada' | 'resumen' | 'ceremonia'

const ORDEN: Vista[] = ['portada', 'resumen', 'ceremonia']

const ETIQUETAS: Record<Vista, string> = {
  portada: 'Invitación a la inauguración',
  resumen: 'Lo que construimos juntos este 2026',
  ceremonia: 'Ceremonia de inauguración: fecha, hora y lugar',
}

const VISTA_ANTERIOR: Record<Vista, Vista> = {
  portada: 'portada',
  resumen: 'portada',
  ceremonia: 'resumen',
}

function vistaDeEstado(estado: unknown): Vista {
  const valor = (estado as { vista?: unknown } | null)?.vista
  return valor === 'resumen' || valor === 'ceremonia' ? valor : 'portada'
}

export default function App() {
  const datos = useMemo(
    () => resolverInvitacion(new URLSearchParams(window.location.search)),
    [],
  )
  const [vista, setVista] = useState<Vista>(() => vistaDeEstado(window.history.state))
  const [entradaInicial, setEntradaInicial] = useState(true)
  const pantalla = useRef<HTMLDivElement>(null)
  const temporizador = useRef<number | null>(null)
  const vistaInicial = useRef(true)
  const vistaActual = useRef<Vista>(vista)
  const retrocesosDisponibles = useRef(0)
  const gesto = useRef<{ id: number; x: number; y: number; inicio: number } | null>(null)

  useEffect(() => {
    vistaActual.current = vista
  }, [vista])

  useEffect(
    () => () => {
      if (temporizador.current !== null) window.clearTimeout(temporizador.current)
    },
    [],
  )

  useEffect(() => {
    window.history.replaceState({ vista: vistaDeEstado(window.history.state) }, '')

    const alVolverDelHistorial = (evento: PopStateEvent) => {
      const siguiente = vistaDeEstado(evento.state)
      const anterior = vistaActual.current
      const paso = ORDEN.indexOf(siguiente) - ORDEN.indexOf(anterior)
      if (paso < 0) retrocesosDisponibles.current = Math.max(0, retrocesosDisponibles.current - 1)
      if (paso > 0) retrocesosDisponibles.current += 1
      if (temporizador.current !== null) window.clearTimeout(temporizador.current)
      vistaActual.current = siguiente
      setEntradaInicial(false)
      setVista(siguiente)
    }

    window.addEventListener('popstate', alVolverDelHistorial)
    return () => window.removeEventListener('popstate', alVolverDelHistorial)
  }, [])

  useEffect(() => {
    if (vistaInicial.current) {
      vistaInicial.current = false
      return
    }
    pantalla.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [vista])

  const irA = useCallback((destino: Vista) => {
    window.history.pushState({ vista: destino }, '')
    retrocesosDisponibles.current += 1
    setEntradaInicial(false)
    setVista(destino)
  }, [])

  const retroceder = useCallback(() => {
    if (retrocesosDisponibles.current > 0) {
      window.history.back()
      return
    }
    const anterior = VISTA_ANTERIOR[vista]
    if (anterior === vista) return
    window.history.replaceState({ vista: anterior }, '')
    setEntradaInicial(false)
    setVista(anterior)
  }, [vista])

  const alCelebrar = useCallback(
    (origen: { x: number; y: number }) => {
      celebrar(origen)
      if (temporizador.current !== null) window.clearTimeout(temporizador.current)
      temporizador.current = window.setTimeout(() => irA('resumen'), 380)
    },
    [irA],
  )

  const alContinuar = useCallback(() => irA('ceremonia'), [irA])

  const alApoyarDedo = useCallback(
    (evento: React.PointerEvent<HTMLDivElement>) => {
      if (evento.pointerType === 'mouse' || !evento.isPrimary || vista === 'portada') return
      gesto.current = {
        id: evento.pointerId,
        x: evento.clientX,
        y: evento.clientY,
        inicio: performance.now(),
      }
    },
    [vista],
  )

  const alLevantarDedo = useCallback(
    (evento: React.PointerEvent<HTMLDivElement>) => {
      const origen = gesto.current
      if (!origen || origen.id !== evento.pointerId) return
      gesto.current = null
      const avanceX = evento.clientX - origen.x
      const avanceY = evento.clientY - origen.y
      const duracion = performance.now() - origen.inicio
      const deslizoAtras = avanceX > 64 && avanceX > Math.abs(avanceY) * 1.6 && duracion < 800
      if (deslizoAtras) retroceder()
    },
    [retroceder],
  )

  const alCancelarGesto = useCallback(() => {
    gesto.current = null
  }, [])

  const conFondoResumen = vista !== 'portada'

  if (!datos) {
    return (
      <main className="stage">
        <section className="aviso-enlace" aria-labelledby="titulo-enlace">
          <img src={`${import.meta.env.BASE_URL}logo-tintaya.png`} alt="TINTAYA Vidrios y Aluminios" width={140} />
          <h1 id="titulo-enlace">Tu invitación es personal</h1>
          <p>{new URLSearchParams(window.location.search).has('id')
            ? 'No encontramos esta invitación. Revisa que el enlace esté completo o solicita uno nuevo.'
            : 'Abre el enlace personalizado que recibiste para ver tu invitación y tus pases.'}</p>
          <a href="https://wa.me/51940208029?text=Hola%2C%20quisiera%20consultar%20mi%20enlace%20de%20invitaci%C3%B3n%20a%20la%20nueva%20sede." target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>
        </section>
      </main>
    )
  }

  return (
    <main className={conFondoResumen ? 'stage stage--resumen' : 'stage'}>
      <MarcaAgua texto={datos.marca.nombre} />
      <article className="card" aria-label={ETIQUETAS[vista]}>
        <div
          className={conFondoResumen ? 'card__fondo card__fondo--resumen' : 'card__fondo'}
          aria-hidden="true"
        >
          <MarcaAgua texto={datos.marca.nombre} />
        </div>
        <div
          className={entradaInicial ? 'vista' : 'vista vista--cambio'}
          key={vista}
          ref={pantalla}
          tabIndex={-1}
          onPointerDown={alApoyarDedo}
          onPointerUp={alLevantarDedo}
          onPointerCancel={alCancelarGesto}
        >
          {vista === 'resumen' && <Resumen datos={datos} alContinuar={alContinuar} />}
          {vista === 'ceremonia' && <Ceremonia datos={datos} />}
          {vista === 'portada' && <Poster datos={datos} alCelebrar={alCelebrar} />}
        </div>
      </article>
    </main>
  )
}
