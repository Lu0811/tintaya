import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Poster } from './components/Poster'
import { Resumen } from './components/Resumen'
import { Ceremonia } from './components/Ceremonia'
import { MarcaAgua } from './components/MarcaAgua'
import { resolverInvitacion } from './config/invitacion'
import { celebrar } from './lib/confeti'

type Vista = 'portada' | 'resumen' | 'ceremonia'

const ETIQUETAS: Record<Vista, string> = {
  portada: 'Invitación a la inauguración',
  resumen: 'Lo que construimos juntos este 2026',
  ceremonia: 'Ceremonia de inauguración: fecha, hora y lugar',
}

export default function App() {
  const datos = useMemo(
    () => resolverInvitacion(new URLSearchParams(window.location.search)),
    [],
  )
  const [vista, setVista] = useState<Vista>('portada')
  const pantalla = useRef<HTMLDivElement>(null)
  const temporizador = useRef<number | null>(null)
  const vistaInicial = useRef(true)

  useEffect(
    () => () => {
      if (temporizador.current !== null) window.clearTimeout(temporizador.current)
    },
    [],
  )

  useEffect(() => {
    if (vistaInicial.current) {
      vistaInicial.current = false
      return
    }
    pantalla.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [vista])

  const alCelebrar = useCallback((origen: { x: number; y: number }) => {
    celebrar(origen)
    if (temporizador.current !== null) window.clearTimeout(temporizador.current)
    temporizador.current = window.setTimeout(() => setVista('resumen'), 380)
  }, [])

  const alContinuar = useCallback(() => setVista('ceremonia'), [])

  const conFondoResumen = vista !== 'portada'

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
        <div className="vista" key={vista} ref={pantalla} tabIndex={-1}>
          {vista === 'resumen' && <Resumen datos={datos} alContinuar={alContinuar} />}
          {vista === 'ceremonia' && <Ceremonia datos={datos} />}
          {vista === 'portada' && <Poster datos={datos} alCelebrar={alCelebrar} />}
        </div>
      </article>
    </main>
  )
}
