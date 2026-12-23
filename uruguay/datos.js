import { normalizar, contiene, palabras } from '../src/data/busqueda.ts'
import { riesgos, graves } from '../src/data/registro.ts'
import { casos } from './casos.js'

export const levels = [...riesgos.slice(0, 3), 'Sin evaluar']
export const rank = (c) => levels.indexOf(c.riesgo)
export const byDate = (a, b) => b.fecha.localeCompare(a.fecha)
export const byRisk = (a, b) => rank(a) - rank(b) || byDate(a, b)
export const year = (c) => c.fecha.slice(0, 4)
export const unique = (items) => [...new Set(items)]
export const years = unique(casos.map(year)).sort().reverse()
export const entities = unique(casos.map((c) => c.entidad).filter(Boolean)).sort((a, b) =>
  a.localeCompare(b, 'es'),
)
export const featured = casos
  .filter((c) => graves.riesgos.some((n) => n === c.riesgo))
  .sort(byRisk)
  .slice(0, graves.cantidad)
export const caseLink = (c) => '#caso-' + c.id

export function buscar(query) {
  const terms = palabras(query)
  return casos.filter((c) =>
    contiene(normalizar([c.nombre, c.entidad, c.sector, c.datos, c.busqueda].join(' ')), terms),
  )
}
