import { normalizar, contiene, palabras } from '../src/data/busqueda.ts'
import { riesgos, graves } from '../src/data/registro.ts'
import { casos } from './casos.js'

export const tipo = (c) => c.tipo ?? 'Exposición de datos'
export const tipos = ['Exposición de datos', 'Incidente informático', 'Suplantación']
export const levels = [...riesgos, 'Sin evaluar']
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
  .filter((c) => !c.pendiente && graves.riesgos.some((n) => n === c.riesgo))
  .sort(byDate)
  .slice(0, graves.cantidad)
export const caseLink = (c) => '#caso-' + c.id

export function buscar(query) {
  const literal = palabras(query).map((word) => (/^c\.?i\.?$/.test(word) ? 'cedula' : word))
  const terms = literal.map((word) => {
    if (/^(brechas?|filtracion(es)?|exposicion(es)?)$/.test(word)) return 'exposicion'
    if (/^(ciberataques?|ataques?|hackeos?|incidentes?)$/.test(word)) return 'incidente'
    if (/^cedulas?$/.test(word)) return 'cedula'
    if (/^(e-?mails?|mails?|correos?)$/.test(word)) return 'correo'
    if (/^(claves?|contrasenas?)$/.test(word)) return 'contrasena'
    if (/^(celular(es)?|telefonos?)$/.test(word)) return 'telefono'
    return word
  })
  return casos.filter((c) => {
    const text = normalizar([c.nombre, c.entidad, c.sector, tipo(c), c.datos, c.busqueda].join(' '))
    if (contiene(text, literal)) return true
    const aliases = text.replaceAll('celular', 'telefono').replaceAll('clave', 'contrasena')
    return contiene(/hackeo|ransomware/.test(aliases) ? aliases + ' incidente' : aliases, terms)
  })
}
