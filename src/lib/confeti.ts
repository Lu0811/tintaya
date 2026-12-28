const PALETA = ['#2d5f7a', '#7a181e', '#8fb4c6', '#ffffff', '#c98b93']

interface Particula {
  x: number
  y: number
  vx: number
  vy: number
  giro: number
  velGiro: number
  ancho: number
  alto: number
  color: string
  vida: number
  forma: 'recto' | 'cinta'
}

function crearCanvas() {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '50',
  })
  document.body.appendChild(canvas)
  return canvas
}

export function celebrar(origen?: { x: number; y: number }) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const canvas = crearCanvas()
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    canvas.remove()
    return
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const ancho = window.innerWidth
  const alto = window.innerHeight
  canvas.width = ancho * dpr
  canvas.height = alto * dpr
  ctx.scale(dpr, dpr)

  const origenX = origen?.x ?? ancho / 2
  const origenY = origen?.y ?? alto * 0.62

  const particulas: Particula[] = Array.from({ length: 110 }, () => {
    const angulo = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15
    const velocidad = 6 + Math.random() * 9
    return {
      x: origenX + (Math.random() - 0.5) * 60,
      y: origenY + (Math.random() - 0.5) * 14,
      vx: Math.cos(angulo) * velocidad,
      vy: Math.sin(angulo) * velocidad,
      giro: Math.random() * Math.PI * 2,
      velGiro: (Math.random() - 0.5) * 0.3,
      ancho: 5 + Math.random() * 6,
      alto: 8 + Math.random() * 10,
      color: PALETA[Math.floor(Math.random() * PALETA.length)],
      vida: 1,
      forma: Math.random() > 0.35 ? 'recto' : 'cinta',
    }
  })

  let ultimo = performance.now()
  const inicio = ultimo
  const DURACION = 2400

  const paso = (ahora: number) => {
    const dt = Math.min(ahora - ultimo, 34) / 16.67
    ultimo = ahora
    const transcurrido = ahora - inicio
    ctx.clearRect(0, 0, ancho, alto)

    for (const p of particulas) {
      p.vy += 0.32 * dt
      p.vx *= 0.988
      p.vy *= 0.992
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.giro += p.velGiro * dt
      p.vida = Math.max(0, 1 - Math.pow(transcurrido / DURACION, 2.4))

      ctx.save()
      ctx.globalAlpha = p.vida
      ctx.translate(p.x, p.y)
      ctx.rotate(p.giro)
      ctx.fillStyle = p.color
      const escala = p.forma === 'cinta' ? 0.55 : 1
      ctx.fillRect((-p.ancho * escala) / 2, -p.alto / 2, p.ancho * escala, p.alto)
      ctx.restore()
    }

    if (transcurrido < DURACION) {
      requestAnimationFrame(paso)
    } else {
      canvas.remove()
    }
  }

  requestAnimationFrame(paso)
}
