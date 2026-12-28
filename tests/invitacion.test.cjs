const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
const invitados = require('../src/data/invitados.json')

// Ejecuta el mismo módulo TypeScript que utiliza la aplicación.
const source = fs.readFileSync('src/config/invitacion.ts', 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
})
const exported = {}
vm.runInNewContext(outputText, {
  exports: exported,
  require: () => invitados,
  URLSearchParams,
})
const { resolverInvitacion, enlaceWhatsapp } = exported

test('cada ID conserva su nombre, pases y mensaje propios', () => {
  for (const [id, cliente] of Object.entries(invitados)) {
    const datos = resolverInvitacion(new URLSearchParams({ id }))
    assert.equal(datos.invitado.nombre, cliente.nombre)
    assert.equal(datos.invitado.personas, cliente.personas)
    assert.equal(datos.invitado.mensaje, cliente.mensaje)
    assert.equal(datos.resumen.pedidos.valor, cliente.pedidos)
  }
})

test('rechaza IDs ausentes, desconocidos y propiedades de Object', () => {
  for (const query of ['', 'id=999', 'id=__proto__', 'id=constructor', 'id=toString', 'id=']) {
    assert.equal(resolverInvitacion(new URLSearchParams(query)), null)
  }
})

test('la URL no puede reemplazar el nombre ni los pases del JSON', () => {
  const datos = resolverInvitacion(new URLSearchParams('id=001&nombre=OTRO&personas=99'))
  assert.equal(datos.invitado.nombre, invitados['001'].nombre)
  assert.equal(datos.invitado.personas, 4)
})

test('WhatsApp lleva el número peruano, el nombre con acentos, ID y pases', () => {
  const datos = resolverInvitacion(new URLSearchParams('id=002'))
  const url = new URL(enlaceWhatsapp(datos))
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/51940208029')
  assert.match(url.searchParams.get('text'), /María Fernández/)
  assert.match(url.searchParams.get('text'), /Invitación 002, para 2 personas/)
})

test('el singular se presenta como una persona', () => {
  const datos = resolverInvitacion(new URLSearchParams('id=001'))
  datos.invitado.personas = 1
  assert.match(new URL(enlaceWhatsapp(datos)).searchParams.get('text'), /para 1 persona en total/)
})
