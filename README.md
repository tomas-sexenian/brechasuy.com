# [brechasuy.com](https://brechasuy.com/)

Registro de brechas de datos e incidentes de ciberseguridad en Uruguay.

[El repositorio de Uruguay](https://github.com/tomas-sexenian/brechasuy.com) es un **fork de [midudev/brechas.es](https://github.com/midudev/brechas.es)**. La idea, el diseño y el código original de [brechas.es](https://brechas.es/) son de [Miguel Ángel Durán (midudev)](https://github.com/midudev). La versión uruguaya es independiente. Conserva el historial del proyecto y su [licencia MIT](LICENSE).

## Qué incluye

Podés buscar una empresa, un organismo o un tipo de dato, filtrar por tipo, año, riesgo y sector, y abrir las fuentes de cada caso. La lista de organizaciones que marcás se guarda en tu navegador.

El registro es parcial y se actualiza a mano. La fecha de cada ficha corresponde a la primera fuente que figura en ella. El filtro "Ocultar exposiciones sin confirmar" excluye los casos pendientes. Las descargas CSV y JSON incluyen todo el registro con los campos `tipo` y `pendiente`. El riesgo es una estimación del posible daño para las personas.

Las estadísticas del CERTuy de [enero a junio de 2026](https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/datos-y-estadisticas/estadisticas/estadisticas-incidentes-seguridad-informacion-primer-semestre) y [todo 2025](https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/datos-y-estadisticas/estadisticas/estadisticas-incidentes-seguridad-informacion-2025) se muestran por separado porque también incluyen incidentes sin exposición de datos personales.

## Qué contamos

Registramos accesos sin autorización, filtraciones de datos y ataques que afectaron a sitios, sistemas o servicios que manejan datos de personas en Uruguay. Esto incluye datos que una organización obtuvo de terceros. Una entidad puede tener varias fichas y una misma divulgación puede afectar a varias entidades. La cantidad de fichas no equivale al número de ataques ni al de personas afectadas.

Las estafas, los mensajes de phishing y las suplantaciones por sí solos quedan fuera. Si una fuente documenta que alguien usó datos de una filtración para cometer una estafa, contalo en la ficha de esa filtración y citá la fuente. Que se use el nombre de una empresa o se conozcan datos de una persona no demuestra que haya habido una brecha.

Incluimos casos con impacto documentado en Uruguay, aunque el incidente haya ocurrido en otro país. Buscamos pistas en foros y redes, y las contrastamos con comunicados, resoluciones, informes técnicos y notas de prensa. Dejamos afuera rumores sin respaldo, cortes de servicio con otra causa conocida e intentos sin impacto documentado.

## Cómo probarlo

Usá Node.js 26 y Bun. Desde la raíz del repositorio, ejecutá lo siguiente.

```sh
bun install --frozen-lockfile
bun run dev
```

Abrí la dirección que indica Astro. Para verificar los tipos, compilar y ejecutar las pruebas, usá `bun run build:ci`. Con `bun run preview` podés revisar la versión compilada.

## Cómo actualizarlo

Para revisar novedades a pedido, usá `$actualizar-brechasuy-com` desde el proyecto. La [rutina](.agents/skills/actualizar-brechasuy-com/SKILL.md) verifica fuentes y actualiza la copia local. La publicación es un paso aparte.

- Las fichas están en [uruguay/casos.js](uruguay/casos.js). Usá un identificador único por caso. Si aparece información nueva, actualizá la ficha existente y agregá la fuente. Mantené el mismo nombre de entidad para agrupar sus casos.
- Para una exposición de datos personales, omití `tipo`. Si el ataque afectó al sistema o al servicio sin una exposición de datos personales confirmada, usá `tipo: 'Incidente informático'`. Mantené la distinción entre el acceso a una cuenta real de un servicio y el uso de una identidad falsa.
- Usá `pendiente: true` si hay un aviso de una posible exposición de datos personales que las fuentes todavía no confirman. Si el único dato incierto es el origen de la información, dejá `entidad: null` y explicalo en el texto. No cuentes una nueva publicación de los mismos datos como otro incidente.
- En el campo `busqueda` incluí sinónimos y datos que la fuente identifica como expuestos o posiblemente expuestos. No incluyas datos que la fuente descarta.
- Actualizá la fecha de revisión en [la portada](uruguay/pages/index.astro). Verificá que la ficha aparezca en el buscador y que sus enlaces abran las fuentes correctas.

La configuración [astro.uy.config.mjs](astro.uy.config.mjs) genera un sitio estático en `dist/`. La edición uruguaya usa componentes, estilos, tipografías y funciones de búsqueda del original. Las páginas españolas y los servicios de Cloudflare del proyecto original quedan fuera de la compilación. No necesitás credenciales ni una base de datos.

Los íconos de las organizaciones se usan para identificarlas y pertenecen a sus titulares. Inter y Source Serif se distribuyen bajo la [licencia OFL](src/fonts/OFL.txt).

## Publicación en GitHub Pages

La web se sirve desde la raíz de la rama `gh-pages`. Los cambios de `main` no se publican automáticamente.

Ejecutá `bun run build:ci` y publicá el contenido de `dist/` en la raíz de `gh-pages`. Incluí `CNAME` para conservar el dominio `brechasuy.com` y `.nojekyll` para que GitHub Pages sirva los archivos de `_astro/`.
