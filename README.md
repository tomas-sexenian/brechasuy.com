# brechas.uy

Registro de brechas de seguridad y exposición de datos personales en Uruguay.

Este proyecto es un **fork de [midudev/brechas.es](https://github.com/midudev/brechas.es)**. La idea, el diseño y el código original de [brechas.es](https://brechas.es/) son de [Miguel Ángel Durán (midudev)](https://github.com/midudev). La versión uruguaya es independiente. Conserva el historial del proyecto y su [licencia MIT](LICENSE).

## Qué incluye

Podés buscar una empresa, un organismo o un tipo de dato, filtrar por año, riesgo y sector, y abrir las fuentes de cada caso. La lista de organizaciones que marcás se guarda en tu navegador.

El registro es parcial y se actualiza a mano. La fecha de cada ficha corresponde a la primera fuente que figura en ella. El filtro "Ocultar exposiciones sin confirmar" excluye los casos pendientes. Las descargas CSV y JSON incluyen todo el registro y el campo `pendiente`. El riesgo es una estimación del posible daño para las personas. Las estadísticas del CERTuy de [enero a junio de 2026](https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/datos-y-estadisticas/estadisticas/estadisticas-incidentes-seguridad-informacion-primer-semestre) y [todo 2025](https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/datos-y-estadisticas/estadisticas/estadisticas-incidentes-seguridad-informacion-2025) se muestran por separado porque también incluyen incidentes sin exposición de datos personales.

## Cómo probarlo

Usá Node.js 26 y Bun. Desde la raíz del repositorio, ejecutá lo siguiente.

```sh
bun install --frozen-lockfile
bun run dev
```

Abrí la dirección que indica Astro. Para verificar los tipos, compilar y ejecutar las pruebas, usá `bun run build:ci`. Con `bun run preview` podés revisar la versión compilada.

## Cómo actualizarlo

- Las fichas están en [uruguay/casos.js](uruguay/casos.js). Usá un identificador único por caso. Si aparece información nueva, actualizá la ficha existente y agregá la fuente. Mantené el mismo nombre de entidad para agrupar sus casos.
- Usá `pendiente: true` si hay un aviso de una posible exposición de datos personales que las fuentes todavía no confirman. Si el único dato incierto es el origen de la información, dejá `entidad: null` y explicalo en el texto. No cuentes una nueva publicación de los mismos datos como otro incidente.
- En el campo `busqueda` incluí sinónimos y datos que la fuente identifica como expuestos o posiblemente expuestos. No incluyas datos que la fuente descarta.
- Actualizá la fecha de revisión en [la portada](uruguay/pages/index.astro). Verificá que la ficha aparezca en el buscador y que sus enlaces abran las fuentes correctas.

La configuración [astro.uy.config.mjs](astro.uy.config.mjs) genera un sitio estático en `dist/`. La edición uruguaya usa componentes, estilos, tipografías y funciones de búsqueda del original. Las páginas españolas y los servicios de Cloudflare del proyecto original quedan fuera de la compilación. No necesitás credenciales ni una base de datos.

Los íconos de las organizaciones se usan para identificarlas y pertenecen a sus titulares. Inter y Source Serif se distribuyen bajo la [licencia OFL](src/fonts/OFL.txt).
