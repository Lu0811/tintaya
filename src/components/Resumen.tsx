import { enlaceWhatsapp, type DatosInvitacion } from '../config/invitacion'

interface Props {
  datos: DatosInvitacion
}

export function Resumen({ datos }: Props) {
  const { marca, invitado, resumen } = datos

  return (
    <div className="recap">
      <header className="recap__marca">
        <img
          className="recap__logo"
          src="/logo-tintaya.png"
          alt={`${marca.nombre} — ${marca.rubro}`}
          width={380}
          height={344}
        />
      </header>

      <p className="recap__titulo">{resumen.titulo}</p>

      <section className="recap__invitado" aria-label="Invitado">
        <h1 className="recap__nombre">{invitado.nombre}</h1>
        <p className="recap__empresa">{invitado.empresa}</p>
      </section>

      <p className="recap__mensaje">{resumen.mensaje}</p>
      <p className="recap__destacado">{resumen.mensajeDestacado}</p>

      <ul className="recap__datos">
        <li className="recap__dato">
          <strong className="recap__valor">{resumen.trayectoria.valor}</strong>
          <span className="recap__etiqueta">{resumen.trayectoria.etiqueta}</span>
          <span className="recap__detalle">{resumen.trayectoria.detalle}</span>
        </li>
        <li className="recap__dato">
          <strong className="recap__valor">{resumen.pedidos.valor}</strong>
          <span className="recap__etiqueta">{resumen.pedidos.etiqueta}</span>
          <span className="recap__detalle">{resumen.pedidos.detalle}</span>
        </li>
      </ul>

      <hr className="recap__linea" />

      <p className="recap__favorito">{resumen.favorito.etiqueta}</p>
      <p className="recap__producto">{resumen.favorito.valor}</p>

      <a
        className="recap__boton"
        href={enlaceWhatsapp(datos)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${resumen.boton} — enviar mensaje por WhatsApp`}
      >
        {resumen.boton}
      </a>
    </div>
  )
}
