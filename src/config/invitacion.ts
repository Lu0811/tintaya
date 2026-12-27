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
}

const limpiar = (valor: string | null, max: number) => {
  const texto = valor?.replace(/\s+/g, ' ').trim() ?? ''
  return texto.length > 0 ? texto.slice(0, max) : null
}

export function resolverInvitacion(params: URLSearchParams): DatosInvitacion {
  const nombre = limpiar(params.get('nombre'), 60)
  const empresa = limpiar(params.get('empresa'), 80)

  return {
    ...INVITACION,
    invitado: {
      nombre: nombre ?? INVITACION.invitado.nombre,
      empresa: empresa ?? INVITACION.invitado.empresa,
    },
  }
}
