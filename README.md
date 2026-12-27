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

## Invitaciones personalizadas por enlace

Sin tocar código también se puede personalizar desde la URL:

```
/?nombre=ANA%20TORRES%20DE%20LA%20CRUZ&empresa=CONSTRUCTORA%20ANDINA%20S.A.C.
```

- `nombre` → reemplaza al invitado.
- `empresa` → reemplaza a la empresa.
- Si un parámetro falta o está vacío, se usa el valor de `src/config/invitacion.ts`.

## Recursos

- `public/logo-tintaya.png` — logotipo (fondo transparente).
- `public/sede-tintaya.png` — fachada de la nueva sede (fondo integrado con transparencia).
- `public/patron-t.png` — patrón tenue del monograma usado en el fondo.

## Comandos

```shell
pnpm install
pnpm dev       # desarrollo
pnpm build     # build de producción
pnpm preview   # sirve el build
```

El botón «Celebremos juntos» lanza una lluvia de confeti con los colores de la marca (se omite si el dispositivo pide movimiento reducido).
