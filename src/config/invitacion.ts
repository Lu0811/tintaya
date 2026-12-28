import invitados from '../data/invitados.json'

interface Invitado {
  nombre: string
  empresa?: string
  personas: number
  mensaje?: string
  anios?: string
  desde?: string
  pedidos?: string
  producto?: string
}

const listado: Record<string, Invitado> = invitados

// Compatibilidad con los enlaces de prueba que ya fueron compartidos.
const idsAnteriores: Record<string, string> = { '001': '86db59', '002': '9598f7' }

export interface DatoResumen {
  valor: string
  etiqueta: string
  detalle: string
}

export interface DatosResumen {
  titulo: string
  mensaje: string
  mensajeDestacado: string
  trayectoria: DatoResumen
  pedidos: DatoResumen
  favorito: {
    etiqueta: string
    valor: string
  }
  boton: string
}

export interface DatoCeremonia {
  etiqueta: string
  valor: string
}

export interface DatosCeremonia {
  antetitulo: string
  tituloPre: string
  titulo: string
  subtitulo: string[]
  fecha: DatoCeremonia
  hora: DatoCeremonia
  lugar: DatoCeremonia
  gracias: string
  lema: {
    antes: string
    marca: string
    despues: string
  }
  boton: string
}

export interface DatosWhatsapp {
  /** Número con código de país, solo dígitos (ej. 51987654321). Si queda vacío, WhatsApp abre el selector de contactos. */
  numero: string
  /** Texto libre que se envía después de «Yo {nombre del invitado}». */
  mensaje: string
}

export interface DatosInvitacion {
  marca: {
    nombre: string
    rubro: string
  }
  evento: {
    antetitulo: string
    titulo: string
  }
  invitado: {
    id: string
    nombre: string
    empresa: string
    personas: number
    mensaje: string
  }
  agradecimiento: {
    titulo: string
    frase: string
  }
  boton: string
  resumen: DatosResumen
  ceremonia: DatosCeremonia
  whatsapp: DatosWhatsapp
}

export const INVITACION: DatosInvitacion = {
  marca: {
    nombre: 'TINTAYA',
    rubro: 'VIDRIOS Y ALUMINIOS',
  },
  evento: {
    antetitulo: 'INAUGURACIÓN - 2026',
    titulo: 'NUEVA SEDE',
  },
  invitado: {
    id: '',
    nombre: '',
    empresa: '',
    personas: 0,
    mensaje: '',
  },
  agradecimiento: {
    titulo: 'Gracias por confiar en nosotros',
    frase: 'este nuevo comienzo tambien es tuyo',
  },
  boton: 'Celebremos juntos',
  resumen: {
    titulo: 'LO QUE CONSTRUIMOS JUNTOS ESTE 2026',
    mensaje: 'Tu confianza ha sido parte de',
    mensajeDestacado: 'nuestro crecimiento',
    trayectoria: {
      valor: '4',
      etiqueta: 'años juntos',
      detalle: 'Desde 2022',
    },
    pedidos: {
      valor: '35',
      etiqueta: 'pedidos',
      detalle: 'realizados',
    },
    favorito: {
      etiqueta: 'Tu producto favorito',
      valor: 'VIDRIO TEMPLADO',
    },
    boton: 'Una nueva sede',
  },
  ceremonia: {
    antetitulo: 'ESTÁS INVITADO',
    tituloPre: 'CEREMONIA DE',
    titulo: 'INAUGURACIÓN',
    subtitulo: ['Acompáñanos a celebrar', 'nuestra nueva sede'],
    fecha: { etiqueta: 'FECHA', valor: 'Sábado 09 de enero' },
    hora: { etiqueta: 'HORA', valor: '4:00 PM.' },
    lugar: { etiqueta: 'LUGAR', valor: 'Calle Dos de Mayo N°709' },
    gracias: 'Gracias por ser parte de nuestra historia',
    lema: { antes: 'Si es', marca: 'TINTAYA', despues: 'es calidad' },
    boton: 'Confirmar asistencia',
  },
  whatsapp: {
    numero: '51940208029',
    mensaje: 'confirmo mi asistencia a la inauguración de la nueva sede.',
  },
}

export function enlaceWhatsapp(datos: DatosInvitacion): string {
  const numero = datos.whatsapp.numero.replace(/\D/g, '')
  const nombre = datos.invitado.nombre.trim()
  const texto = [nombre, datos.whatsapp.mensaje.trim()].filter(Boolean).join(' ')
  const cantidad = datos.invitado.personas
  const mensaje = `Yo ${texto} Invitación ${datos.invitado.id}, para ${cantidad} ${cantidad === 1 ? 'persona' : 'personas'} en total (incluyéndome).`
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

export function resolverInvitacion(params: URLSearchParams): DatosInvitacion | null {
  const entradas = Array.from(params.entries())
  const codigoCorto = entradas.length === 1 && entradas[0][1] === '' ? entradas[0][0] : ''
  const solicitado = params.get('id') ?? codigoCorto
  const id = Object.prototype.hasOwnProperty.call(idsAnteriores, solicitado)
    ? idsAnteriores[solicitado]
    : solicitado
  // Solo se admiten IDs presentes en el JSON; la URL no modifica nombres ni cupos.
  const cliente = Object.prototype.hasOwnProperty.call(listado, id) ? listado[id] : null
  if (!cliente || !cliente.nombre.trim() || !Number.isInteger(cliente.personas) || cliente.personas < 1) return null

  const resumen = INVITACION.resumen

  return {
    ...INVITACION,
    invitado: {
      id,
      nombre: cliente.nombre,
      empresa: cliente.empresa ?? '',
      personas: cliente.personas,
      mensaje: cliente.mensaje ?? '',
    },
    resumen: {
      ...resumen,
      trayectoria: {
        ...resumen.trayectoria,
        valor: cliente.anios ?? resumen.trayectoria.valor,
        detalle: cliente.desde ? `Desde ${cliente.desde}` : resumen.trayectoria.detalle,
      },
      pedidos: {
        ...resumen.pedidos,
        valor: cliente.pedidos ?? resumen.pedidos.valor,
      },
      favorito: {
        ...resumen.favorito,
        valor: cliente.producto ?? resumen.favorito.valor,
      },
    },
  }
}
