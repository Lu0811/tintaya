import { readFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'

const invitados = JSON.parse(readFileSync(new URL('../src/data/invitados.json', import.meta.url), 'utf8'))
const base = 'https://lu0811.github.io/tintaya/'

if (process.argv.includes('--nuevo')) {
  let codigo
  do {
    codigo = randomBytes(3).toString('hex')
  } while (Object.hasOwn(invitados, codigo))
  console.log(`Código disponible: ${codigo}`)
  console.log(`Agrega una entrada con esta clave en src/data/invitados.json.`)
  console.log(`Enlace después de agregar y publicar: ${base}?${codigo}`)
} else {
  for (const [codigo, cliente] of Object.entries(invitados)) {
    console.log(`${cliente.nombre} (${cliente.personas} personas): ${base}?${encodeURIComponent(codigo)}`)
  }
}
