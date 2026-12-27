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
    nombre: string
    empresa: string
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
    nombre: 'MIGUEL ROSAS VALDIVIA',
    empresa: 'IMPORTACIONES Y SERVICIOS SAN ISIDRO E.I.R.L.',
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
    boton: 'Un nueva sede',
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
    numero: '',
    mensaje: 'confirmo mi asistencia a la inauguración de la nueva sede.',
  },
}

export function enlaceWhatsapp(datos: DatosInvitacion): string {
  const numero = datos.whatsapp.numero.replace(/\D/g, '')
  const nombre = datos.invitado.nombre.trim()
  const texto = [nombre, datos.whatsapp.mensaje.trim()].filter(Boolean).join(' ')
  const mensaje = `Yo ${texto}`.trim()
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

const limpiar = (valor: string | null, max: number) => {
  const texto = valor?.replace(/\s+/g, ' ').trim() ?? ''
  return texto.length > 0 ? texto.slice(0, max) : null
}

const soloDigitos = (valor: string | null, max: number) => {
  const digitos = valor?.replace(/\D/g, '') ?? ''
  return digitos.length > 0 ? digitos.slice(0, max) : null
}

export function resolverInvitacion(params: URLSearchParams): DatosInvitacion {
  const nombre = limpiar(params.get('nombre'), 60)
  const empresa = limpiar(params.get('empresa'), 80)
  const anios = soloDigitos(params.get('anios'), 3)
  const desde = soloDigitos(params.get('desde'), 4)
  const pedidos = soloDigitos(params.get('pedidos'), 5)
  const producto = limpiar(params.get('producto'), 40)

  const resumen = INVITACION.resumen

  return {
    ...INVITACION,
    invitado: {
      nombre: nombre ?? INVITACION.invitado.nombre,
      empresa: empresa ?? INVITACION.invitado.empresa,
    },
    resumen: {
      ...resumen,
      trayectoria: {
        ...resumen.trayectoria,
        valor: anios ?? resumen.trayectoria.valor,
        detalle: desde ? `Desde ${desde}` : resumen.trayectoria.detalle,
      },
      pedidos: {
        ...resumen.pedidos,
        valor: pedidos ?? resumen.pedidos.valor,
      },
      favorito: {
        ...resumen.favorito,
        valor: producto ?? resumen.favorito.valor,
      },
    },
  }
}
