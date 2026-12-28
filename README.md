# Invitación digital TINTAYA · Nueva sede

Frontend con React, TypeScript y Vite. Una plantilla conserva las tres pantallas, imágenes, animaciones y confeti. Cada enlace identifica al invitado por `?id=` desde un JSON central. Sin backend ni base de datos.

## Clientes de prueba

Los nombres, empresas y cifras siguientes son ficticios para demostración:

| ID | Invitado | Pases | Enlace después de publicar |
| --- | --- | --- | --- |
| 001 | Familia Quispe | 4 | https://lu0811.github.io/tintaya/?id=001 |
| 002 | María Fernández | 2 | https://lu0811.github.io/tintaya/?id=002 |

Los pases incluyen al titular. Un ID inexistente, eliminado o ausente muestra un aviso y permite consultar por WhatsApp, sin confirmar a nombre de otro invitado. Los antiguos parámetros `nombre`, `empresa`, etc. ya no modifican la invitación.

## Editar invitados

Edita `src/data/invitados.json`. Cada clave es un ID único entre comillas para conservar los ceros:

```json
{
  "001": {
    "nombre": "Familia Quispe",
    "empresa": "Cliente de prueba · datos ficticios",
    "personas": 4,
    "mensaje": "Será una alegría compartir este nuevo comienzo con ustedes.",
    "anios": "4",
    "desde": "2022",
    "pedidos": "35",
    "producto": "VIDRIO TEMPLADO"
  }
}
```

`nombre` y `personas` son obligatorios; `personas` debe ser un entero mayor que cero. El resto es opcional. `mensaje` aparece en portada. Las cifras y el producto alimentan el resumen; al omitirlos se usan los valores generales configurados. Reemplaza las cifras de prueba antes de enviar invitaciones reales. Agrega o elimina entradas sin duplicar HTML. Cada cambio requiere una nueva publicación.

Los datos de una web frontend son públicos, incluso con IDs difíciles de adivinar. Usa solo información que puedas publicar; los IDs identifican una invitación, no autentican personas.

## Confirmación por WhatsApp

Configurado en `src/config/invitacion.ts`: **+51 940208029**, como `51940208029`.

El botón final abre el chat con nombre, ID y cantidad total de personas. Ejemplo: «Yo Familia Quispe confirmo mi asistencia a la inauguración de la nueva sede. Invitación 001, para 4 personas en total (incluyéndome).»

El invitado debe pulsar **Enviar** en WhatsApp. El sitio no registra confirmaciones ni verifica entregas: las recibes directamente en ese chat.

## Vista previa al compartir

`index.html` incluye metadatos Open Graph estáticos y una portada `public/compartir.png`, accesible en `https://lu0811.github.io/tintaya/compartir.png`. Todos los enlaces comparten la misma portada profesional. El nombre, pases y mensaje se personalizan dentro de la invitación.

La vista previa depende de WhatsApp y su caché: compruébala después de publicar enviando ambos enlaces a un chat de prueba. Si reemplazas la portada, cambia también su nombre o versión en `og:image` y `twitter:image` para evitar una imagen anterior en caché. Si cambias el usuario o repositorio, actualiza esas URL, `og:url` y `base` en `vite.config.ts`.

## Publicar en GitHub Pages

Los cambios están preparados para `v0/invitacion-nueva-sede`. `.github/workflows/pages.yml` compila y publica con GitHub Actions al subir cambios a esa rama o a `main`.

1. Abre **Settings → Pages → Build and deployment → Source → GitHub Actions**. Para alojamiento gratuito con GitHub Free, el repositorio debe ser público.
2. Sube los cambios:

```powershell
git add .
git commit -m "Personaliza invitaciones por ID y configura GitHub Pages"
git push origin v0/invitacion-nueva-sede
```

3. Espera a que termine **Actions → Publicar invitación en GitHub Pages**. Si subiste el commit antes de habilitar Pages, ejecuta **Run workflow** seleccionando esta rama.
4. Abre y comparte los enlaces de la tabla.

No publiques directamente `/src`: Vite necesita compilar. El workflow publica `dist`, con rutas preparadas para `/tintaya/`. No se ha hecho push desde este entorno.

## Desarrollo

Requiere Node.js 22 y npm. `package-lock.json` fija las dependencias.

```powershell
npm ci
npm run dev
# http://localhost:5173/tintaya/?id=001
npm test
npm run lint
npm run build
npm run preview
# http://localhost:4173/tintaya/?id=002
```

Fecha, hora, lugar y textos generales siguen en `src/config/invitacion.ts`. Se conservaron los datos del evento de la rama original: revisa el año, pues la portada indica 2026 y la ceremonia dice «Sábado 09 de enero» sin año.
