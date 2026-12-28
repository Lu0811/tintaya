import type { DatosInvitacion } from '../config/invitacion'

interface Props {
  datos: DatosInvitacion
  alCelebrar: (origen: { x: number; y: number }) => void
}

export function Poster({ datos, alCelebrar }: Props) {
  const { marca, evento, invitado, agradecimiento, boton } = datos

  const alPulsar = (eventoClick: React.MouseEvent<HTMLButtonElement>) => {
    const rect = eventoClick.currentTarget.getBoundingClientRect()
    alCelebrar({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <div className="poster">
      <header className="poster__marca">
        <img
          className="poster__logo"
          src={`${import.meta.env.BASE_URL}logo-tintaya.png`}
          alt={`${marca.nombre} — ${marca.rubro}`}
          width={380}
          height={344}
        />
      </header>

      <p className="poster__antetitulo">{evento.antetitulo}</p>
      <h1 className="poster__titulo">{evento.titulo}</h1>

      <figure className="poster__foto">
        <img
          src={`${import.meta.env.BASE_URL}sede-tintaya.png`}
          alt={`Fachada de la nueva sede de ${marca.nombre}`}
          width={606}
          height={508}
        />
      </figure>

      <section className="poster__invitado" aria-label="Invitado">
        <h2 className="poster__nombre">{invitado.nombre}</h2>
        <p className="poster__empresa">{invitado.empresa}</p>
        <p className="invitado__pases">Invitación para {invitado.personas} {invitado.personas === 1 ? 'persona' : 'personas'}</p>
      </section>

      <hr className="poster__linea" />

      <p className="poster__gracias">{agradecimiento.titulo}</p>
      <p className="poster__frase">{invitado.mensaje || agradecimiento.frase}</p>

      <button type="button" className="poster__boton" onClick={alPulsar}>
        {boton}
      </button>
    </div>
  )
}
