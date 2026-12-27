import type { DatosInvitacion } from '../config/invitacion'
import { celebrar } from '../lib/confeti'

interface Props {
  datos: DatosInvitacion
}

export function Poster({ datos }: Props) {
  const { marca, evento, invitado, agradecimiento, boton } = datos

  const alCelebrar = (eventoClick: React.MouseEvent<HTMLButtonElement>) => {
    const rect = eventoClick.currentTarget.getBoundingClientRect()
    celebrar({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <div className="poster">
      <header className="poster__marca">
        <img
          className="poster__logo"
          src="/logo-tintaya.png"
          alt={`${marca.nombre} — ${marca.rubro}`}
          width={380}
          height={344}
        />
      </header>

      <p className="poster__antetitulo">{evento.antetitulo}</p>
      <h1 className="poster__titulo">{evento.titulo}</h1>

      <figure className="poster__foto">
        <img
          src="/sede-tintaya.png"
          alt={`Fachada de la nueva sede de ${marca.nombre}`}
          width={606}
          height={508}
        />
      </figure>

      <section className="poster__invitado" aria-label="Invitado">
        <h2 className="poster__nombre">{invitado.nombre}</h2>
        <p className="poster__empresa">{invitado.empresa}</p>
      </section>

      <hr className="poster__linea" />

      <p className="poster__gracias">{agradecimiento.titulo}</p>
      <p className="poster__frase">{agradecimiento.frase}</p>

      <button type="button" className="poster__boton" onClick={alCelebrar}>
        {boton}
      </button>
    </div>
  )
}
