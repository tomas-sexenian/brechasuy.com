---
name: actualizar-brechasuy-com
description: Busca y verifica filtraciones de datos e incidentes de seguridad con impacto en Uruguay. Actualiza y prueba la edición local de brechasuy.com cuando el usuario lo pide.
---

# Actualizar brechasuy.com

Ejecutá una revisión manual completa. Dejá la página local al día. No programes tareas ni hagas push o despliegues salvo que el usuario lo pida expresamente en esa ejecución.

## Retomar la última revisión

- Trabajá en el repositorio `tomas-sexenian/brechasuy.com`. Leé las secciones de criterios y actualización de `README.md`. Revisá el estado de Git y conservá las actualizaciones locales de ejecuciones anteriores, incluso si todavía no llegaron al remoto. Si usás otro árbol de trabajo, incluí esas fichas en la comparación y en el resultado.
- Desde la raíz, ejecutá `node .agents/skills/actualizar-brechasuy-com/scripts/estado.mjs`. El informe toma la fecha de revisión de la portada, retrocede siete días para captar publicaciones tardías y llega hasta hoy en Uruguay. Si pasaron meses, cubrí todo el intervalo en tramos.
- Buscá novedades sobre cada pendiente y sobre los casos recientes, incluidos cambios de alcance, desmentidos, resoluciones y restablecimientos. Abrí las fichas por su ID en `uruguay/casos.js` para leer sus fuentes. Investigá también antecedentes más antiguos si aparecen pistas nuevas.

## Qué entra en el registro

- Incluí filtraciones, accesos sin autorización y ataques que afectaron a sitios, sistemas o servicios que manejan datos de personas en Uruguay. Los datos pueden provenir del titular o de terceros.
- Excluí estafas, phishing y suplantaciones aisladas. Solo mencioná un fraude en la ficha de la filtración si una fuente documenta que se usaron datos de esa filtración para cometerlo. Citá esa fuente. Que alguien imite a una empresa o conozca datos de una persona no prueba una brecha.
- Distinguí el acceso indebido a un servicio real de la creación de una cuenta falsa. Por ejemplo, la toma del canal de reservas de un hotel es un incidente. Un mensaje que imita al hotel queda fuera. Descartá también los intentos sin impacto documentado.

## Investigar en paralelo

Repartí las búsquedas entre varios agentes de solo lectura cuando estén disponibles. Pasales los criterios de inclusión. Pediles fecha de publicación, enlace directo, qué datos o servicio se vieron afectados, dudas y posible ID existente. Centralizá la edición.

1. Revisá CERTuy, Agesic, resoluciones de la URCDP, Ministerio del Interior, BCU, intendencias, universidades, prestadores de salud y comunicados de los organismos involucrados. Abrí también los PDF enlazados.
2. Consultá avisos de empresas, bancos, medios nacionales y del interior, blogs de seguridad e informes técnicos. Incluí incidentes internacionales si hay evidencia de impacto en Uruguay.
3. Usá Google con fechas y búsquedas por dominio. Combiná Uruguay, departamentos y nombres de entidades con términos como filtración, exposición, acceso indebido, ransomware, sitio alterado, caída por ataque o acceso no autorizado a cuentas de un servicio. Buscá también en Reddit, en particular r/uruguay y r/CharruaDevs, y en foros públicos locales y de soporte. Seguí las pistas hasta una fuente verificable.

Abrí cada fuente nueva y comprobá la fecha, el vínculo con Uruguay, qué ocurrió y qué se descartó. Priorizá la comunicación directa y contrastá versiones si se contradicen. Los comentarios, titulares y fragmentos del buscador por sí solos no alcanzan. No consultes bases robadas ni enlaces de atacantes. No incluyas datos de víctimas ni instrucciones para reproducir ataques.

## Integrar los hallazgos

- Compará organización, nombres alternativos, fecha del hecho, servicio, datos y enlaces con **todo** el registro. Un nuevo informe o una reventa de la misma base actualiza la ficha existente. Conservá su ID y la fecha de su primera fuente. Diferenciá hechos independientes de la misma entidad.
- Aplicá las reglas del README y los criterios de riesgo de `uruguay/registro.js`. Usá solo dos tipos. Para una exposición de datos personales omití `tipo`. Si hay un aviso concreto de una posible exposición, marcá `pendiente: true` y explicá qué falta confirmar. Para un ataque que afectó al sistema o servicio sin indicios concretos de exposición personal, usá `tipo: 'Incidente informático'`. Un intento de estafa por sí solo tampoco justifica una ficha pendiente.
- Si se confirma solo una parte, detallá la incertidumbre restante en el texto. Si un desmentido deja la ficha sin sustento, corregí la atribución y no la sigas contando como exposición. No conviertas cantidades de archivos o registros en personas.
- Seguí el formato de las fichas vecinas. Usá enlaces HTTPS directos, guías existentes y términos de búsqueda respaldados. Ordená por fecha de publicación descendente. Mantené el diseño, los créditos a brechas.es y la separación entre fichas y estadísticas agregadas del CERTuy.
- Si hay cambios y completaste la revisión, actualizá `const revision` en `uruguay/pages/index.astro` con la fecha local. Si la búsqueda quedó incompleta, no adelantes el corte. Si no hay novedades verificables, dejá el contenido y la fecha intactos.

## Comprobar y entregar

Revisá las fichas nuevas y modificadas. Si mencionan fraude, verificá el vínculo con la filtración en la fuente citada. Ejecutá de nuevo el informe y compará los totales y pendientes. Si hubo cambios, corré `bun run build:ci` y `git diff --check`. Abrí la vista local en escritorio y móvil. Probá cada ficha nueva o corregida por búsqueda y enlace directo, los filtros de tipo y pendientes, los enlaces y los recuentos de la portada y las descargas CSV y JSON. Corregí los errores y repetí las comprobaciones afectadas.

Dejá los cambios verificados en el proyecto local que abrió el usuario, sin sobrescribir trabajo ajeno. Si usa una vista previa estática, recompilala ahí y comprobá que sirva el registro actualizado. Informá el intervalo revisado, las altas y correcciones con fuentes, los pendientes, las limitaciones y el enlace local. Si no hubo novedades, decilo. No prometas cobertura total.
