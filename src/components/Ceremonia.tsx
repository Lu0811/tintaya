import { enlaceWhatsapp, type DatosInvitacion } from '../config/invitacion'

interface Props {
  datos: DatosInvitacion
}

export function Ceremonia({ datos }: Props) {
  const { marca, ceremonia } = datos
  const datosEvento = [ceremonia.fecha, ceremonia.hora, ceremonia.lugar]

  return (
    <div className="ceremonia">
      <header className="ceremonia__marca">
        <img
          className="ceremonia__logo"
          src={`${import.meta.env.BASE_URL}logo-tintaya.png`}
          alt={`${marca.nombre} — ${marca.rubro}`}
          width={380}
          height={344}
        />
      </header>

      <p className="ceremonia__antetitulo">{ceremonia.antetitulo}</p>
      <p className="ceremonia__pre">{ceremonia.tituloPre}</p>
      <h1 className="ceremonia__titulo">{ceremonia.titulo}</h1>

      <p className="ceremonia__subtitulo">
        {ceremonia.subtitulo.map((linea) => (
          <span key={linea}>{linea}</span>
        ))}
      </p>

      <hr className="ceremonia__linea" />

      <dl className="ceremonia__datos">
        {datosEvento.map((dato) => (
          <div className="ceremonia__dato" key={dato.etiqueta}>
            <dt className="ceremonia__etiqueta">{dato.etiqueta}</dt>
            <dd className="ceremonia__valor">{dato.valor}</dd>
          </div>
        ))}
      </dl>

      <hr className="ceremonia__linea" />

      <p className="invitado__pases">{datos.invitado.nombre} · {datos.invitado.personas} {datos.invitado.personas === 1 ? 'pase' : 'pases'}</p>
      <p className="ceremonia__gracias">{ceremonia.gracias}</p>
      <p className="ceremonia__lema">
        {ceremonia.lema.antes} <strong>{ceremonia.lema.marca}</strong>{' '}
        {ceremonia.lema.despues}
      </p>

      <a
        className="ceremonia__boton"
        href={enlaceWhatsapp(datos)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ceremonia.boton} — enviar mensaje por WhatsApp`}
      >
        <span>{ceremonia.boton}</span>
      </a>
      <p className="confirmacion__nota">Se abrirá WhatsApp. Envía el mensaje para confirmar.</p>
    </div>
  )
}
