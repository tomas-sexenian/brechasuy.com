import { casos } from './casos'
import {
  tipos,
  tipo,
  unique,
  levels,
  rank,
  byDate,
  byRisk,
  year,
  years,
  entities,
  caseLink,
  buscar,
} from './datos'

const $ = (selector) => document.querySelector(selector)
const months = 'ene feb mar abr may jun jul ago set oct nov dic'.split(' ')
casos.sort(byDate)
const historyOf = (name) => casos.filter((c) => c.entidad === name)
const sectors = unique(casos.map((c) => c.sector)).sort()
const orgLink = (name) => '#entidad-' + historyOf(name)[0].id
const date = (c) => {
  const [y, m, d] = c.fecha.split('-')
  return `<time datetime="${c.fecha}">${+d} ${months[m - 1]} ${y}</time>`
}
function organization(c, group = false) {
  const logo = group && c.entidad === 'Antel' ? 'antel.ico' : c.icono
  const marks = { teanon: '◎', job: 'J', florida: 'JF', alfa: 'AP', ort: 'ORT', guyer: 'G' }
  const symbol = logo
    ? `<img class="logo" src="assets/${logo}" alt="">`
    : `<span class="logo ${c.id}" aria-hidden="true">${marks[c.id] || c.nombre[0]}</span>`
  return `<strong class="org">${symbol}${group ? c.entidad : c.nombre}</strong>`
}
function risk(c) {
  return `<span class="risk level${rank(c)}">${c.riesgo}</span>`
}
const status = (c) =>
  c.pendiente
    ? '<span class="pending">Exposición sin confirmar</span> · '
    : c.tipo
      ? '<span class="kind">' + tipo(c) + '</span> · '
      : ''
const decision = (c) => [c.sancion, c.medida].filter(Boolean).join('. ')
const meta = (c) => `<div class="meta">${risk(c)}${date(c)}</div>`
let grouped = false,
  expanded = false,
  sort = 'date',
  direction = 1
const filters = $('#filters'),
  query = $('#query')
for (const [id, values] of [
  ['tipo', tipos],
  ['year', years],
  ['sector', sectors],
  ['risk', levels],
]) {
  for (const v of values) $('#' + id).add(new Option(v, v))
}
function render() {
  const term = query.value.trim()
  const selected = [$('#year').value, $('#risk').value, $('#sector').value, $('#tipo').value]
  const repeated = $('#repeat').checked
  const confirmed = $('#confirmed').checked
  const results = buscar(term).filter(
    (c) =>
      (!confirmed || !c.pendiente) &&
      (!selected[3] || tipo(c) === selected[3]) &&
      (!selected[0] || year(c) === selected[0]) &&
      (!selected[1] || c.riesgo === selected[1]) &&
      (!selected[2] || c.sector === selected[2]) &&
      (!repeated ||
        (c.entidad && historyOf(c.entidad).filter((item) => !confirmed || !item.pendiente).length > 1)),
  )
  const names = unique(results.map((c) => c.entidad).filter(Boolean))
  $('#cases span').textContent = results.length
  $('#orgs span').textContent = names.length
  $('#cases').setAttribute('aria-pressed', !grouped)
  $('#orgs').setAttribute('aria-pressed', grouped)
  $('#column').textContent = grouped ? 'Sector y casos encontrados' : 'Qué pasó'
  for (const key of ['date', 'risk']) {
    const button = $('#' + key + 'Order')
    button.classList.toggle('active', sort === key)
    button.textContent =
      (key === 'date' ? 'Fecha' : 'Riesgo') + (sort === key && direction === -1 ? ' ↑' : ' ↓')
  }
  const rows = grouped
    ? names.map((name) => {
        const matches = results.filter((c) => c.entidad === name)
        const pending = matches.filter((c) => c.pendiente).length
        const latest = matches[0]
        const highest = matches.sort(byRisk)[0]
        return {
          ...latest,
          riesgo: highest.riesgo,
          datos:
            latest.sector +
            ' · ' +
            matches.length +
            (matches.length === 1 ? ' caso' : ' casos') +
            (pending ? ' · ' + pending + ' sin confirmar' : ''),
        }
      })
    : results
  rows.sort((a, b) => {
    if (sort === 'date') return direction * byDate(a, b)
    if ([a, b].some((c) => c.riesgo === 'Sin evaluar')) return byRisk(a, b)
    return direction * (rank(a) - rank(b)) || byDate(a, b)
  })
  const tags = selected.filter(Boolean)
  if (confirmed) tags.push('Sin casos pendientes')
  if (repeated) tags.push('Más de un caso')
  if (term) tags.push('Búsqueda activa')
  $('#applied').hidden = !tags.length
  $('#applied span').textContent = tags.join(' · ')
  const showAll = expanded || tags.length || rows.length <= 10
  $('#results').innerHTML =
    rows
      .slice(0, showAll ? rows.length : 10)
      .map(
        (c) =>
          `<a class="row grid" href="${grouped ? orgLink(c.entidad) : caseLink(c)}">${date(c)}${organization(c, grouped)}<span class="data">${grouped ? '' : status(c)}${c.datos}</span>${risk(c)}</a>`,
      )
      .join('') ||
    (grouped && results.length
      ? '<p class="empty">Estos casos no se atribuyen a una organización. Abrí la pestaña Casos para verlos.</p>'
      : '<p class="empty">No hay coincidencias. Probá con otro nombre o cambiá los filtros.</p>')
  $('#more').hidden = tags.length > 0 || rows.length <= 10
  $('#more').textContent = expanded
    ? 'Ver menos'
    : (grouped ? 'Ver las ' : 'Ver los ') + rows.length + (grouped ? ' organizaciones' : ' casos')
  $('.headings>span').textContent = grouped ? 'Organización' : 'Organización o caso'
}
function toggleFilters(open) {
  filters.hidden = !open
  $('#filter').setAttribute('aria-expanded', open)
}
$('#filter').onclick = () => toggleFilters(filters.hidden)
filters.onsubmit = (e) => {
  e.preventDefault()
  toggleFilters(false)
  $('#filter').focus()
}
filters.onchange = render
function clearFilters() {
  filters.reset()
  render()
}
$('#clearFilters').onclick = clearFilters
$('#applied button').onclick = () => {
  query.value = ''
  clearFilters()
  query.focus()
}
query.oninput = render
document.addEventListener('keydown', (e) => {
  if ($('dialog').open) return
  if (e.key === '/' && document.activeElement !== query && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    query.focus()
  }
  if (e.key === 'Escape' && !filters.hidden) toggleFilters(false)
})
$('#more').onclick = () => {
  expanded = !expanded
  render()
  if (!expanded) $('#registro').scrollIntoView()
}
for (const key of ['cases', 'orgs'])
  $('#' + key).onclick = () => {
    grouped = key === 'orgs'
    expanded = false
    render()
  }
for (const key of ['date', 'risk'])
  $('#' + key + 'Order').onclick = () => {
    direction = key === sort ? -direction : 1
    sort = key
    render()
  }
render()

const guides = {
  servicio: [
    'Servicio interrumpido o sitio alterado',
    'Consultá los avisos oficiales de la organización por otro canal. Si una operación quedó pendiente, comprobá su estado antes de repetirla. Si ves mensajes extraños en la página, evitá ingresar datos.',
  ],
  fraude: [
    'Mensaje, llamada o anuncio sospechoso',
    'Contactá a la organización por un canal que ya conozcas. Evitá los enlaces del mensaje. Si compartiste una clave, cambiala desde el sitio oficial. Si diste datos de pago, llamá a tu banco.',
  ],
  identidad: [
    'Cédula, pasaporte o huella',
    'Consultá a la organización qué datos tuyos quedaron expuestos. Si te llega un pedido para validar tu identidad, contactá a la entidad por su canal oficial. No mandes una foto de la cédula por respuesta.',
  ],
  contacto: [
    'Teléfono, correo o dirección',
    'Que alguien sepa tu nombre o tu dirección no prueba quién es. Si te pide dinero o códigos, cortá la comunicación y llamá al número oficial.',
  ],
  salud: [
    'Datos de salud',
    'Pedile a tu prestador que te informe qué parte de tu historia clínica quedó expuesta. Guardá los avisos que recibiste. Si querés presentar una denuncia, consultá los canales de la URCDP.',
  ],
  banco: [
    'Tarjeta o cuenta bancaria',
    'Si ves un movimiento que no reconocés, llamá enseguida a tu banco desde un número oficial. Pedí el bloqueo del medio de pago afectado y guardá el número de reclamo.',
  ],
  clave: [
    'Contraseña',
    'Cambiá la contraseña desde el sitio oficial y también en las cuentas donde la repetiste. Cerrá sesiones que no reconozcas y activá la verificación en dos pasos.',
  ],
  privacidad: [
    'Fotos u otros datos personales',
    'Podés pedirle a la organización acceso a tus datos y solicitar que los corrija o elimine cuando corresponda. Guardá una copia del pedido y de la respuesta.',
  ],
}
const citizen = 'https://www.gub.uy/tramites/denuncias-unidad-reguladora-control-datos-personales-urcdp'
const cert =
  'https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/comunicacion/publicaciones/reportar-incidente'
const forms =
  'https://www.gub.uy/unidad-reguladora-control-datos-personales/tramites-y-servicios/formularios'
const fraud =
  'https://www.gub.uy/ministerio-interior/comunicacion/publicaciones/evita-fraudes-protege-informacion-online'
const bank =
  'https://usuariofinanciero.bcu.gub.uy/medios-de-pago/advertencias-de-uso-de-instrumentos-de-pago/'
const entry = (href, label) => `<a class="entry" href="${href}">${label}</a>`
const external = (label, url) =>
  `<a class="entry external" href="${url}" target="_blank" rel="noopener">${label}</a>`
const guideLink = (id) => entry('#guia-' + id, guides[id][0])
$('#guideLinks').innerHTML = Object.keys(guides).map(guideLink).join('')
const dialog = $('dialog')
const key = 'brechasuy.com:entidades'
let saved = new Set(),
  canSave = true
try {
  const selection = localStorage.getItem(key) ?? localStorage.getItem('brechas.uy:entidades')
  saved = new Set(JSON.parse(selection ?? '[]').filter((name) => entities.includes(name)))
} catch {
  canSave = false
}
function toggleSaved(name) {
  if (saved.has(name)) saved.delete(name)
  else saved.add(name)
  try {
    localStorage.setItem(key, JSON.stringify([...saved]))
  } catch {
    canSave = false
  }
}
const warning = () =>
  canSave
    ? ''
    : '<p role="status">El navegador bloqueó el guardado. La selección solo dura hasta que recargues la página.</p>'
function saveLink(name) {
  return `<button class="textlink" data-save="${name}">${saved.has(name) ? 'Quitar de mis empresas' : 'Guardar en mis empresas'}</button>`
}
function savedList() {
  return `<p>Marcá las organizaciones que usás. Tu selección queda en este navegador. Cualquiera que lo use puede verla.</p>
    ${warning()}<h3>Casos de tu selección (${casos.filter((c) => saved.has(c.entidad)).length})</h3>
    ${
      casos
        .filter((c) => saved.has(c.entidad))
        .map((c) => entry(caseLink(c), `<span>${c.nombre} · ${status(c)}${c.datos}</span>`))
        .join('') || '<p>Todavía no marcaste ninguna organización.</p>'
    }
    <h3>Organizaciones</h3>${entities.map((name) => `<label class="choice"><input type="checkbox" data-save="${name}" ${saved.has(name) ? 'checked' : ''}>${organization(historyOf(name)[0], true)}</label>`).join('')}`
}
function detail(c) {
  return `${organization(c)}<h2 id="title">${c.datos}</h2>${meta(c)}
    <p>${status(c)}${c.texto}</p>${decision(c) ? '<p><b>Resolución de la URCDP</b><br>' + decision(c) + '.</p>' : ''}
    <h3>Fuentes</h3>${c.fuentes.map(([name, url]) => external(name, url)).join('')}
    <h3>Qué podés hacer</h3>${c.guias.map(guideLink).join('')}
    ${warning()}<div class="actions">${c.entidad ? saveLink(c.entidad) + `<a href="${orgLink(c.entidad)}">Historial de ${c.entidad}</a>` : ''}
    <a href="#criterios">Cómo estimamos el riesgo</a></div>`
}
function page(title, body) {
  return '<h2 id="title">' + title + '</h2>' + body
}
function route(hash) {
  const c = casos.find((item) => caseLink(item) === hash)
  if (c) return detail(c)
  const name = casos.find((item) => '#entidad-' + item.id === hash)?.entidad
  if (name)
    return page(
      name,
      `<p>${historyOf(name)[0].sector} · Historial completo</p>${warning()}${saveLink(name)}
    ${historyOf(name)
      .map((item) =>
        entry(caseLink(item), `<span>${date(item)}<br>${status(item)}${item.datos}</span>${risk(item)}`),
      )
      .join('')}`,
    )
  const id = Object.keys(guides).find((k) => hash === '#guia-' + k)
  if (id) {
    const source =
      id === 'servicio'
        ? external('CERTuy', cert)
        : id === 'clave'
          ? external(
              'Agesic · Uso seguro de contraseñas',
              'https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/publicaciones/uso-seguro-contrasenas',
            )
          : id === 'banco'
            ? external('Banco Central del Uruguay', bank)
            : ['salud', 'privacidad'].includes(id)
              ? external('Formularios de la URCDP', forms)
              : external('Ministerio del Interior', fraud)
    return page(
      guides[id][0],
      '<p>' +
        guides[id][1] +
        '</p><h3>Más información</h3>' +
        source +
        entry('#avisar', 'Dónde hacer una denuncia'),
    )
  }
  switch (hash) {
    case '#mis-empresas':
      return page('Mis empresas', savedList())
    case '#avisar':
      return page(
        'Dónde avisar de una brecha',
        `
      <p>Este sitio no recibe denuncias ni archivos. Elegí el canal oficial según tu situación.</p>
      <h3>Si usaron tus datos sin permiso</h3><p>La Unidad Reguladora y de Control de Datos Personales recibe denuncias sobre el uso de tus datos.</p>
      ${external('Denunciar ante la URCDP', citizen)}
      <h3>Si reportás un incidente de tu organización</h3><p>El Centro Nacional de Respuesta a Incidentes de Seguridad Informática publica los canales y pasos para reportarlo.</p>
      ${external('Cómo reportar al CERTuy', cert)}`,
      )
    case '#manifiesto':
      return page(
        'Por qué existe brechasuy.com',
        `
      <p>Si una organización que usás anuncia un incidente, querés saber qué pasó, si tus datos están en riesgo y qué podés hacer.</p>
      <p>Reunimos en un solo lugar los avisos de empresas, organismos y medios de Uruguay. Cada ficha enlaza las fuentes para que puedas leerlas y ver qué se confirmó.</p>
      <p>Es un registro ciudadano independiente. No publicamos bases filtradas ni buscamos personas por cédula o correo.</p>
      ${entry('#criterios', 'Criterios y privacidad')}`,
      )
    case '#criterios':
      return page(
        'Criterios y privacidad',
        `
      <p>Incluimos incidentes y campañas con impacto u objetivos documentados en Uruguay. Usamos comunicados, resoluciones, informes y prensa. Las conversaciones en foros sirven para encontrar pistas. No alcanzan por sí solas para publicar un caso.</p>
      <p>En "Exposición de datos" agrupamos las divulgaciones y accesos a datos personales, incluidos los avisos pendientes. En "Incidente informático" figuran ataques o intentos sin una filtración personal acreditada. La categoría "Suplantación" reúne campañas que usan el nombre de una institución, sin atribuirle una brecha.</p>
      <p>Marcamos "Exposición sin confirmar" cuando hay un aviso o un incidente, pero las fuentes no permiten asegurar que alguien haya visto o copiado datos personales. Podés ocultar esos casos con los filtros.</p>
      <p>La fecha es la de la primera fuente de la ficha. Puede ser posterior al hecho. Agrupamos los avisos repetidos sobre la misma campaña. Cuando una divulgación afecta a varias organizaciones, puede haber una ficha por organización. El total cuenta fichas, no ataques independientes. El registro es parcial y no equivale al total del CERTuy. Los casos sin origen identificado y las suplantaciones externas quedan fuera de la lista de organizaciones. En esa lista mostramos la fecha más reciente y el mayor riesgo entre los resultados.</p>
      <h3>Riesgo para las personas</h3>
      <p>Es una estimación propia del posible daño si los datos se exponen. No indica la probabilidad de que haya ocurrido ni atribuye responsabilidad legal.</p>
      <p><b>Muy alto.</b> Datos médicos o biométricos.<br><b>Alto.</b> Documentos de identidad, claves, datos financieros o expedientes de menores.<br><b>Medio.</b> Datos de contacto, fotos, fechas de nacimiento, datos laborales o perfiles educativos.<br><b>Bajo.</b> Solo direcciones de correo.<br><b>Sin evaluar.</b> No se conoce el alcance o no hay datos personales que evaluar.</p>
      <h3>Privacidad</h3><p>El buscador funciona en tu dispositivo. Solo guardamos las organizaciones que marcás en este navegador. Para quitarlas, desmarcalas en <a href="#mis-empresas">Mis empresas</a>. No usamos cookies ni analítica.</p>
      <p>Cuando visitás la versión pública, <a href="https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener">GitHub Pages</a> registra tu dirección IP por seguridad. Las fuentes externas tienen sus propias políticas.</p>`,
      )
    case '#sanciones':
      return page(
        'Resoluciones de la URCDP',
        '<p>Estas son las decisiones que figuran en las fuentes de este registro. Abrí cada ficha para leer la resolución completa.</p>' +
          casos
            .filter((c) => decision(c))
            .map((c) => entry(caseLink(c), `<span>${date(c)} · ${c.nombre}<br>${decision(c)}</span>`))
            .join(''),
      )
  }
}
const homeTitle = document.title
let returnHash = ''
let closing = false
function navigate() {
  const body = route(location.hash)
  if (!body) {
    returnHash = location.hash
    dialog.close()
    document.title = homeTitle
    return
  }
  $('#detail').innerHTML = body
  document.title = $('#title').textContent + ' · brechasuy.com'
  if (!dialog.open) dialog.showModal()
  $('#detail').scrollTop = 0
  $('#close').focus({ preventScroll: true })
}
document.addEventListener('click', (event) => {
  if (
    event.defaultPrevented ||
    event.button ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return
  const anchor = event.target.closest('a[href^="#"]')
  if (!anchor || !route(anchor.hash)) return
  event.preventDefault()
  history.pushState({ steps: (history.state?.steps || 0) + 1 }, '', anchor.hash)
  navigate()
})
function closeDetail() {
  if (history.state?.steps) {
    closing = true
    history.go(-history.state.steps)
    return
  }
  history.replaceState(null, '', location.href.split('#')[0] + returnHash)
  navigate()
}
dialog.oncancel = (e) => {
  e.preventDefault()
  closeDetail()
}
$('#close').onclick = closeDetail
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      closeDetail()
  }
  const name = e.target.dataset.save
  if (!name) return
  const top = $('#detail').scrollTop
  toggleSaved(name)
  $('#detail').innerHTML = route(location.hash)
  const control = [...dialog.querySelectorAll('[data-save]')].find((el) => el.dataset.save === name)
  $('#detail').scrollTop = top
  control.focus()
}
window.addEventListener('popstate', () => {
  if (closing && route(location.hash))
    history.replaceState(null, '', location.href.split('#')[0] + returnHash)
  closing = false
  navigate()
})

const series = {
  2025: [3190, 2321, 3116, 1024, 5779, 1584, 2431, 2760, 4692, 4089, 5382, 6400],
  2026: [3640, 5070, 4514, 7586, 6979, 4610],
}
function renderPeriod() {
  const period = $('#periodo').value
  const monthly = series[period]
  $('#monthly').classList.toggle('semestre', monthly.length === 6)
  $('#monthly').innerHTML = monthly
    .map(
      (count, i) =>
        `<div>${count.toLocaleString('es-UY')}<i style="height:${count / 44}px"></i>${months[i]}</div>`,
    )
    .join('')
  $('#incidentTotal').textContent = monthly.reduce((a, b) => a + b, 0).toLocaleString('es-UY')
  $('#periodName').textContent = period === '2026' ? 'Entre enero y junio de 2026' : 'En todo 2025'
  $('#certSource').href =
    'https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/datos-y-estadisticas/estadisticas/estadisticas-incidentes-seguridad-informacion-' +
    (period === '2026' ? 'primer-semestre' : '2025')
}
$('#periodo').onchange = renderPeriod
renderPeriod()
function download(format) {
  const columns = [
    'fecha',
    'tipo',
    'nombre',
    'entidad',
    'sector',
    'datos',
    'riesgo',
    'pendiente',
    'texto',
    'sancion',
    'medida',
    'fuentes',
  ]
  const quote = (value) => '"' + String(value ?? '').replaceAll('"', '""') + '"'
  const records = casos.map((c) => ({ ...c, tipo: tipo(c), pendiente: Boolean(c.pendiente) }))
  const csv = [
    columns.join(','),
    ...records.map((c) =>
      columns
        .map((k) => quote(k === 'fuentes' ? c.fuentes.map((f) => f[1]).join(' | ') : c[k]))
        .join(','),
    ),
  ].join('\r\n')
  const csvFile = format === 'csv'
  const blob = new Blob([csvFile ? '\ufeff' + csv : JSON.stringify(records, null, 2)], {
    type: csvFile ? 'text/csv;charset=utf-8' : 'application/json',
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'brechasuy.com.' + format
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
document
  .querySelectorAll('[data-export]')
  .forEach((button) => (button.onclick = () => download(button.dataset.export)))
navigate()
