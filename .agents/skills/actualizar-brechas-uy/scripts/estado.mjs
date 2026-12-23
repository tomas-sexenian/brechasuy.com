import { readFileSync } from 'node:fs'
import { casos } from '../../../../uruguay/casos.js'
import { tipo } from '../../../../uruguay/datos.js'

const portada = readFileSync(new URL('../../../../uruguay/pages/index.astro', import.meta.url), 'utf8')
const revision = portada.match(/^const revision = ['"](\d{4}-\d{2}-\d{2})['"]/m)?.[1]
const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo' }).format(new Date())
if (!revision || revision > hoy) throw new Error('Revisá la fecha de la portada antes de acotar la búsqueda.')

const inicio = new Date(revision)
inicio.setUTCDate(inicio.getUTCDate() - 7)
const desde = inicio.toISOString().slice(0, 10)
const resumen = (c) => ({ id: c.id, fecha: c.fecha, nombre: c.nombre, tipo: tipo(c), datos: c.datos })

console.log(JSON.stringify({
  revision,
  desde,
  hasta: hoy,
  total: casos.length,
  fuentes: new Set(casos.flatMap((c) => c.fuentes.map(([, url]) => url))).size,
  pendientes: casos.filter((c) => c.pendiente).map(resumen),
  recientes: casos.filter((c) => !c.pendiente && c.fecha >= desde).map(resumen),
}, null, 2))
