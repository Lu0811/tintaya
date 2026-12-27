import { useMemo } from 'react'
import { Poster } from './components/Poster'
import { resolverInvitacion } from './config/invitacion'

export default function App() {
  const datos = useMemo(
    () => resolverInvitacion(new URLSearchParams(window.location.search)),
    [],
  )

  return (
    <main className="stage">
      <article className="card" aria-label="Invitación a la inauguración">
        <div className="card__fondo" aria-hidden="true" />
        <Poster datos={datos} />
      </article>
    </main>
  )
}
