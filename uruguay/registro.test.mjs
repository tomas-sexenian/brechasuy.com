import test from 'node:test'
import assert from 'node:assert/strict'
import { buscar, levels } from './datos.js'
import { casos } from './casos.js'

test('busca por palabras sin tildes y excluye datos descartados en el relato', () => {
  assert.ok(buscar('huellas antel').some((c) => c.id === 'tuid'))
  assert.ok(buscar('cedulas anep').some((c) => c.id === 'anep'))
  assert.ok(!buscar('contraseñas').some((c) => c.id === 'tuid'))
})

test('cada ficha tiene un enlace único, fecha, nivel de riesgo y fuente pública', () => {
  assert.equal(new Set(casos.map((c) => c.id)).size, casos.length)
  for (const c of casos) {
    assert.match(c.id, /^[a-z0-9-]+$/)
    assert.equal(new Date(c.fecha).toISOString().slice(0, 10), c.fecha)
    assert.ok(levels.includes(c.riesgo))
    assert.ok(c.fuentes.length > 0)
    for (const [, url] of c.fuentes) assert.equal(new URL(url).protocol, 'https:')
  }
})
