import test from 'node:test'
import assert from 'node:assert/strict'
import { buscar, levels, featured, byDate, tipo, tipos } from './datos.js'
import { casos } from './casos.js'

test('busca por palabras sin tildes y excluye datos descartados en el relato', () => {
  assert.ok(buscar('huellas antel').some((c) => c.id === 'tuid'))
  assert.ok(buscar('cedulas anep').some((c) => c.id === 'anep'))
  assert.ok(!buscar('contraseñas').some((c) => c.id === 'tuid'))
})

test('las búsquedas por CI, correo y contraseña reconocen las variantes locales', () => {
  for (const [query, equivalent] of [
    ['CI', 'cédulas'],
    ['celulares', 'teléfono'],
    ['mail', 'correos'],
    ['contraseña', 'claves'],
  ]) {
    assert.ok(buscar(query).length)
    assert.deepEqual(buscar(query), buscar(equivalent))
  }
  assert.ok(buscar('CI').every((c) => /cédula/i.test([c.nombre, c.datos, c.busqueda].join(' '))))
})

test('destaca los casos graves más recientes sin incluir exposiciones pendientes', () => {
  assert.deepEqual(
    featured,
    casos
      .filter((c) => !c.pendiente && ['Muy alto', 'Alto'].includes(c.riesgo))
      .sort(byDate)
      .slice(0, 4),
  )
})

test('distingue las campañas de los incidentes y las exposiciones', () => {
  assert.ok(buscar('phishing').some((c) => tipo(c) === 'Suplantación'))
  assert.ok(buscar('incidente midinero').some((c) => c.id === 'midinero'))
  assert.ok(buscar('filtración TuID').some((c) => c.id === 'tuid' && !c.pendiente))
  for (const c of casos) {
    assert.ok(tipos.includes(tipo(c)))
    if (c.pendiente) assert.equal(tipo(c), 'Exposición de datos')
    if (tipo(c) === 'Suplantación') assert.equal(c.entidad, null)
  }
})

test('encuentra cada ficha por su nombre y resumen aunque contengan sinónimos', () => {
  for (const c of casos) {
    assert.ok(buscar(c.nombre).includes(c), c.nombre)
    assert.ok(buscar(c.datos).includes(c), c.datos)
  }
})

test('cada ficha tiene un enlace único, fecha, nivel de riesgo y fuente pública', () => {
  assert.equal(new Set(casos.map((c) => c.id)).size, casos.length)
  for (const c of casos) {
    assert.match(c.id, /^[a-z0-9-]+$/)
    assert.equal(new Date(c.fecha).toISOString().slice(0, 10), c.fecha)
    assert.ok(levels.includes(c.riesgo))
    assert.ok(c.fuentes.length > 0)
    assert.ok(c.pendiente === undefined || typeof c.pendiente === 'boolean')
    assert.equal(new Set(c.fuentes.map((f) => f[1])).size, c.fuentes.length)
    for (const [, url] of c.fuentes) assert.equal(new URL(url).protocol, 'https:')
  }
})
