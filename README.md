# Invitación digital — TINTAYA, Nueva Sede 2026

Invitación vertical 9:16 (pensada para celular) que en escritorio se muestra como una tarjeta enmarcada. Hecha con Vite + React + TypeScript.

## Editar los datos de la invitación

Todo el texto variable vive en un solo archivo:

```
src/config/invitacion.ts
```

```ts
export const INVITACION: DatosInvitacion = {
  marca: { nombre: 'TINTAYA', rubro: 'VIDRIOS Y ALUMINIOS' },
  evento: { antetitulo: 'INAUGURACIÓN - 2026', titulo: 'NUEVA SEDE' },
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
```

Cambia `invitado.nombre` y `invitado.empresa` y guarda: la vista se actualiza sola. Los textos largos se acomodan solos (el nombre y la empresa pueden ocupar dos líneas).

## Recorrido de la invitación

1. **Portada** — «Celebremos juntos» lanza el confeti y avanza.
2. **Resumen** — «Lo que construimos juntos este 2026» con las cifras del invitado; el botón «Un nueva sede» avanza.
3. **Ceremonia** — fecha, hora y lugar de la inauguración; el botón «Confirmar asistencia» abre WhatsApp.

## Página 3: ceremonia de inauguración

Los textos de la tercera página se editan en `INVITACION.ceremonia`:

```ts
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
```

`subtitulo` acepta una o dos líneas. En `lema`, la palabra `marca` se muestra en negrita.

## Botón final: mensaje por WhatsApp

El botón «Confirmar asistencia» de la ceremonia abre WhatsApp con un mensaje ya escrito. Se configura en `INVITACION.whatsapp`:

```ts
whatsapp: {
  numero: '51987654321', // código de país + número, solo dígitos
  mensaje: 'confirmo mi asistencia a la inauguración de la nueva sede.',
},
```

- `numero` → teléfono que recibe el mensaje. Si se deja vacío (`''`), WhatsApp abre el selector de contactos para elegir a quién enviarlo.
- `mensaje` → texto libre que se puede editar. Se envía siempre como **«Yo {nombre del invitado} {mensaje}»**, así que no hace falta escribir «Yo» ni el nombre: el saludo se arma solo con el invitado de cada enlace.

Ejemplo con el invitado `MIGUEL ROSAS VALDIVIA`: *«Yo MIGUEL ROSAS VALDIVIA confirmo mi asistencia a la inauguración de la nueva sede.»*

## Invitaciones personalizadas por enlace

Sin tocar código también se puede personalizar desde la URL:

```
/?nombre=ANA%20TORRES%20DE%20LA%20CRUZ&empresa=CONSTRUCTORA%20ANDINA%20S.A.C.
```

- `nombre` → reemplaza al invitado (también se usa en el mensaje de WhatsApp).
- `empresa` → reemplaza a la empresa.
- `anios`, `desde`, `pedidos`, `producto` → alimentan las cifras y el producto favorito del resumen.
- Si un parámetro falta o está vacío, se usa el valor de `src/config/invitacion.ts`.

## Recursos

- `public/logo-tintaya.png` — logotipo (fondo transparente).
- `public/sede-tintaya.png` — fachada de la nueva sede (fondo integrado con transparencia).
- Marca de agua vertical «TINTAYA» — generada con texto en `src/components/MarcaAgua.tsx` y estilos en `src/index.css`.

## Comandos

```shell
pnpm install
pnpm dev       # desarrollo
pnpm build     # build de producción
pnpm preview   # sirve el build
```

El botón «Celebremos juntos» lanza una lluvia de confeti con los colores de la marca (se omite si el dispositivo pide movimiento reducido).
