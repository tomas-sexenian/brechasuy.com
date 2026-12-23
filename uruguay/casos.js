export const casos = [
  {
    id: 'fvet',
    fecha: '2026-12-18',
    nombre: 'Udelar · Veterinaria',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Datos de estudiantes y tutores de EVA',
    riesgo: 'Sin evaluar',
    guias: ['clave', 'privacidad'],
    texto:
      'La Facultad de Veterinaria informó de ataques a su red y anunció que restablecería las contraseñas de EVA el 27 de noviembre. El Observador informó que el 21 de noviembre un tercero había dicho tener datos de estudiantes y tutores. La Facultad no confirmó que se filtraran ni que los hechos estuvieran relacionados.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/asi-los-ciberdelincuentes-golpearon-al-estado-uruguayo-2026-y-uno-cayo-n6067570',
      ],
    ],
    busqueda: 'Universidad de la República FVET estudiantes tutores',
    pendiente: true,
  },
  {
    id: 'guri',
    fecha: '2026-12-18',
    nombre: 'ANEP · GURI Familia',
    entidad: 'ANEP',
    sector: 'Educación',
    datos: 'Registros escolares de Primaria',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'Según el recuento de El Observador, el 6 de agosto se ofrecieron más de 1,1 millones de registros atribuidos a GURI Familia, de Primaria. No hay confirmación oficial de la exposición ni de que los registros sean nuevos. La cifra no equivale a una cantidad de estudiantes.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/asi-los-ciberdelincuentes-golpearon-al-estado-uruguayo-2026-y-uno-cayo-n6067570',
      ],
    ],
    icono: 'anep.ico',
    busqueda: 'Primaria Administración Nacional de Educación Pública',
    pendiente: true,
  },
  {
    id: 'caranchos',
    icono: 'caranchos.svg',
    busqueda: 'teléfonos direcciones domicilios víctimas siniestros salud',
    fecha: '2026-12-10',
    nombre: 'Caso Caranchos',
    entidad: null,
    sector: 'Salud',
    datos: 'Historias clínicas y fotos de lesiones',
    riesgo: 'Muy alto',
    guias: ['salud', 'contacto'],
    texto:
      'Policías y personal de salud compartieron datos de víctimas de siniestros de tránsito con intermediarios que buscaban captar clientes. Entre los datos había teléfonos, domicilios y documentación médica. Al 11 de diciembre había 30 personas condenadas, incluidas las ocho del 8 y 9 de diciembre.',
    fuentes: [
      [
        'Fiscalía General de la Nación',
        'https://www.gub.uy/fiscalia-general-nacion/comunicacion/noticias/ocho-nuevos-condenados-caso-caranchos',
      ],
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Noticias/Caso-Caranchos-condenaron-a-cuatro-policias-una-abogada-y-tres-trabajadores-de-la-salud-uc985170',
      ],
      [
        'Telemundo · Entrevista con el fiscal',
        'https://www.teledoce.com/telemundo/nacionales/fue-una-investigacion-que-se-fue-dando-de-manera-piramidal-fiscal-del-caso-caranchos-conto-en-que-esta-la-causa-que-ya-lleva-30-condenas/',
      ],
    ],
  },
  {
    id: 'teanon',
    fecha: '2026-12-03',
    nombre: 'Operación Teanon',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Datos personales en redes sociales',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'El Ministerio del Interior confirmó que se difundieron datos personales de uruguayos en redes sociales. La Justicia condenó al responsable a ocho meses de prisión por acceso ilícito a datos informáticos. El comunicado no identifica el origen ni el tipo de datos.',
    fuentes: [
      [
        'Ministerio del Interior',
        'https://www.gub.uy/ministerio-interior/comunicacion/noticias/condenado-ocho-meses-prision-filtrar-datos-personales-ciudadanos',
      ],
    ],
  },
  {
    id: 'blanco',
    fecha: '2026-09-08',
    nombre: 'Blanco & Etcheverry',
    entidad: 'Blanco & Etcheverry',
    sector: 'Servicios jurídicos',
    datos: 'Expedientes, nóminas y datos fiscales',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'El Observador informó que se publicaron archivos del estudio jurídico y contable con expedientes de clientes, declaraciones fiscales y nóminas. El análisis citado por el medio identificó al menos 35 personas físicas y 149 empresas.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/hackean-y-filtran-300-gb-informacion-un-estudio-juridico-y-contable-uruguayo-n6056459',
      ],
    ],
    busqueda: 'Gunra información financiera declaraciones fiscales',
  },
  {
    id: 'job',
    fecha: '2026-07-07',
    nombre: 'Job Uruguay',
    entidad: 'Job Uruguay',
    sector: 'Empleo',
    datos: 'Datos compartidos sin permiso',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La Unidad Reguladora y de Control de Datos Personales (URCDP) constató que se comunicaron datos personales sin consentimiento y que había bases de datos sin registrar. La denuncia mencionaba imágenes.',
    sancion: 'Apercibimiento',
    fuentes: [
      [
        'URCDP · Resolución 17/026',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-17026-denuncia',
      ],
    ],
  },
  {
    id: 'requiro',
    fecha: '2026-07-07',
    nombre: 'Estudio Requiro · Créditos Directos',
    entidad: 'Estudio Requiro y Créditos Directos',
    sector: 'Servicios financieros',
    datos: 'Cobranza comunicada a terceros',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'El estudio contactó a los jefes de una persona para cobrar una deuda por cuenta de Créditos Directos. La URCDP concluyó que esa comunicación a terceros se hizo sin consentimiento. La resolución trata un caso individual.',
    fuentes: [
      [
        'URCDP · Resolución 16/026',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-16026-denuncia',
      ],
    ],
    sancion: 'Observación a ambas empresas',
    busqueda: 'deuda información financiera',
  },
  {
    id: 'rastreo',
    fecha: '2026-05-18',
    nombre: 'Servicio de rastreo',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Datos de tres figuras públicas',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'Según El Observador, una persona que decía integrar PampaLeaks publicó datos personales de tres figuras públicas para ofrecer consultas sobre uruguayos. No hay confirmación del origen de la información ni del alcance del servicio ofrecido.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberdelincuente-puso-la-venta-un-servicio-rastreo-uruguayos-y-filtro-datos-personales-autoridades-n6044369',
      ],
      [
        'El País',
        'https://www.elpais.com.uy/informacion/policiales/grupo-de-ciberdelincuentes-afirma-haber-creado-un-servicio-de-rastreo-de-uruguayos-con-datos-personales',
      ],
    ],
    busqueda: 'PampaLeaks',
  },
  {
    id: 'tuid',
    busqueda: 'huellas dactilares biometría identidad digital',
    fecha: '2026-05-15',
    nombre: 'Antel · TuID',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    icono: 'tuid.png',
    datos: 'Posible exposición de rasgos de huellas',
    riesgo: 'Muy alto',
    guias: ['identidad', 'privacidad'],
    texto:
      'Antel confirmó un acceso sin autorización a TuID. Hasta 163 personas registradas entre febrero y octubre de 2020 podrían haber tenido expuestos rasgos de sus huellas dactilares. Antel informó que avisó a esas personas y descartó la exposición de contraseñas y del PIN de firma. Los registros posteriores a octubre de 2020 quedaron fuera de este hallazgo.',
    fuentes: [
      [
        'Antel · Comunicado sobre TuID',
        'https://antel.com.uy/institucional/sala-de-prensa/comunicados/comunicado-tuid',
      ],
    ],
    pendiente: true,
  },
  {
    id: 'hg',
    fecha: '2026-05-14',
    nombre: 'HG',
    entidad: 'HG',
    sector: 'Tecnología',
    datos: 'Credenciales de empleados',
    riesgo: 'Alto',
    guias: ['clave'],
    texto:
      'El Observador verificó la exposición de datos de acceso de empleados de HG, subsidiaria de Antel. La empresa informó que no había detectado afectación a clientes ni socios.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/empresa-antel-activo-un-monitoreo-reforzado-la-filtracion-12-gb-datos-n6043989',
      ],
      [
        'El Observador · Datos expuestos',
        'https://www.elobservador.com.uy/ciberdelincuentes-filtran-accesos-servidores-una-empresa-antel-n6043757',
      ],
    ],
    busqueda: 'Antel usuarios contraseñas',
  },
  {
    id: 'florida',
    fecha: '2026-03-10',
    nombre: 'Junta Departamental de Florida',
    entidad: 'Junta Departamental de Florida',
    sector: 'Gobierno',
    datos: 'Archivos de la Junta',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La Junta confirmó el incidente. Los atacantes dijeron tener recibos de sueldo y datos de contribuyentes. La publicación citada no confirma que hayan obtenido esa información.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/sociedad/hackeo-la-junta-florida-grupo-hacker-afirma-tener-archivos-del-organismo-y-propone-negociar-un-rescate-n5396850',
      ],
    ],
    pendiente: true,
  },
  {
    id: 'alfa',
    fecha: '2026-03-06',
    nombre: 'Alfa Plast',
    entidad: 'Alfa Plast',
    sector: 'Industria',
    datos: 'Foto exhibida sin consentimiento',
    riesgo: 'Medio',
    guias: ['privacidad'],
    texto:
      'La URCDP constató que la empresa exhibió la imagen de una persona en un cartel a la vista del público sin su consentimiento. La resolución también menciona que había bases de datos sin registrar.',
    sancion: 'Apercibimiento',
    fuentes: [
      [
        'URCDP · Resolución 4/026',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-4026-denuncia',
      ],
    ],
  },
  {
    id: 'bhu',
    fecha: '2025-10-14',
    nombre: 'BHU',
    entidad: 'BHU',
    sector: 'Banca',
    datos: 'Informes crediticios y documentos de clientes',
    riesgo: 'Alto',
    guias: ['banco', 'identidad', 'clave'],
    texto:
      'El Banco Hipotecario del Uruguay informó que el incidente no causó una afectación financiera a sus clientes. La prensa verificó que entre los archivos publicados había informes crediticios, títulos de propiedad y credenciales del personal. No se conoce la cantidad de personas afectadas.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/tras-ciberataque-el-bhu-afirma-que-no-hubo-afectacion-financiera-que-implico-el-hackeo-n990128',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nacional/tras-ciberataque-que-dejo-perdidas-millonarias-bhu-no-tiene-encargado-seguridad-informatica-y-espera-servicio-civil-n6051402',
      ],
      [
        'El País',
        'https://www.elpais.com.uy/informacion/politica/tras-ciberataque-bhu-gasto-12-millones-en-remediacion-y-reconstruccion-de-sistemas-no-se-pago-ningun-rescate',
      ],
    ],
    busqueda: 'Banco Hipotecario del Uruguay credenciales contraseñas títulos de propiedad',
  },
  {
    id: 'anep',
    busqueda:
      'Administración Nacional de Educación Pública nombres funcionarios docentes Gestión Humana',
    fecha: '2025-10-03',
    nombre: 'ANEP',
    entidad: 'ANEP',
    sector: 'Educación',
    icono: 'anep.ico',
    datos: 'Cédulas y asistencia del personal',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'La Administración Nacional de Educación Pública confirmó un ataque el 30 de setiembre. Según El Observador, se accedió a nombres, cédulas y registros de asistencia del personal docente y no docente del sistema de Gestión Humana.',
    fuentes: [
      ['ANEP', 'https://www.anep.edu.uy/ataque-cibernetico-del-30-de-septiembre'],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nacional/primaria-aplico-el-modo-paranoia-y-corto-internet-ciberataque-n6019814',
      ],
    ],
  },
  {
    id: 'ort',
    fecha: '2025-09-30',
    nombre: 'Universidad ORT Uruguay',
    entidad: 'Universidad ORT Uruguay',
    sector: 'Educación',
    datos: 'Contacto de estudiantes y docentes',
    riesgo: 'Medio',
    guias: ['contacto'],
    texto:
      'La universidad informó que se publicaron sin permiso datos de contacto que los usuarios podían consultar entre sí. Según su investigación preliminar, no se vulneró la base de datos de la universidad ni se expuso información académica, administrativa o sensible.',
    fuentes: [
      [
        'Universidad ORT Uruguay',
        'https://fc.ort.edu.uy/novedades/comunicado-respecto-a-publicacion-no-autorizada-de-datos',
      ],
    ],
  },
  {
    id: 'ceibal',
    fecha: '2025-09-30',
    nombre: 'Ceibal · CREA',
    entidad: 'Ceibal',
    sector: 'Educación',
    icono: 'ceibal.svg',
    datos: 'Datos básicos de perfiles de CREA',
    riesgo: 'Medio',
    guias: ['contacto', 'clave'],
    texto:
      'Alguien usó una cuenta comprometida de CREA para consultar datos básicos de otros perfiles. Ceibal descartó el acceso a la red interna y al historial de uso de la plataforma.',
    fuentes: [
      [
        'El País · Comunicado de Ceibal',
        'https://www.elpais.com.uy/informacion/policiales/ceibal-investiga-filtracion-de-datos-de-la-plataforma-crea-afirman-que-no-hubo-ciberataque-a-red-interna',
      ],
    ],
  },
  {
    id: 'corte',
    fecha: '2025-09-22',
    nombre: 'Corte Electoral',
    entidad: 'Corte Electoral',
    sector: 'Gobierno',
    icono: 'gobierno.png',
    datos: 'Trámites en línea',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La Corte Electoral confirmó un incidente en los trámites en línea. Su comunicado no confirmó las cifras ni las categorías de documentos que los atacantes dijeron haber obtenido.',
    fuentes: [
      [
        'Subrayado · Comunicado de la Corte Electoral',
        'https://www.subrayado.com.uy/ciberdelincuentes-afirman-haber-accedido-mas-620000-registros-corte-electoral-que-reconoce-el-ataque-n988401',
      ],
      [
        'Montevideo Portal · Respuesta de la Corte',
        'https://www.montevideo.com.uy/Noticias/Corte-Electoral-tomo-medidas-pertinentes-tras-ciberataque-que-filtro-620-mil-registros-uc937472',
      ],
    ],
    pendiente: true,
  },
  {
    id: 'mtss',
    busqueda:
      'Ministerio de Trabajo y Seguridad Social documento de identidad nombres apellido teléfonos',
    fecha: '2025-06-06',
    nombre: 'MTSS · Vía Trabajo',
    entidad: 'MTSS',
    sector: 'Empleo',
    icono: 'gobierno.png',
    datos: 'Cédulas, correos y celulares',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'El Ministerio de Trabajo y Seguridad Social confirmó una filtración en Vía Trabajo. El CERTuy estimó unos 350.800 registros, que podrían incluir documento, nombre y apellido. El Observador confirmó que había cédulas, correos electrónicos y números de celular. El total de registros no indica cuántas personas distintas figuran.',
    fuentes: [
      [
        'Ministerio de Trabajo y Seguridad Social',
        'https://www.gub.uy/ministerio-trabajo-seguridad-social/comunicacion/noticias/mtss-toma-medidas-tras-incidente-seguridad-via-trabajo',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nacional/correos-cedulas-identidad-y-numeros-celulares-hackers-pusieron-la-venta-mas-300000-archivos-del-mtss-n6003083',
      ],
    ],
  },
  {
    id: 'vehiculos',
    fecha: '2025-06-01',
    nombre: 'Datos de conductores',
    entidad: null,
    sector: 'Transporte',
    datos: 'Cédulas y matrículas',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'Subrayado informó de una oferta de archivos que supuestamente contenían datos de conductores y vehículos. El SUCIVE dijo que no había evidencia de que los datos hubieran salido de su plataforma. La URCDP informó que analizaba el caso.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/sucive-hackeo-no-existe-evidencia-alguna-que-sea-un-incidente-seguridad-la-plataforma-n978550',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/hackeos-al-estado-que-dice-la-unidad-reguladora-datos-personales-ataques-organismos-n6024282',
      ],
    ],
    busqueda: 'sucive vehículos',
    pendiente: true,
  },
  {
    id: 'mides-abril',
    busqueda: 'Ministerio de Desarrollo Social correos teléfonos fechas de nacimiento núcleo familiar',
    fecha: '2025-04-07',
    nombre: 'MIDES · Abril',
    entidad: 'MIDES',
    sector: 'Gobierno',
    icono: 'gobierno.png',
    datos: 'Cédulas, domicilios y datos familiares',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto', 'privacidad'],
    texto:
      'Montevideo Portal informó de la publicación de 37.756 documentos con cédulas, fechas de nacimiento, datos del núcleo familiar, domicilios, correos y teléfonos. El MIDES confirmó que recibió un aviso de exposición el 7 de abril. No detalló qué datos se expusieron ni si hay personas en común con el caso de marzo.',
    fuentes: [
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Noticias/Filtran-mas-de-37-mil-documentos-del-Mides-con-datos-personales-en-nuevo-ciberataque-uc920071',
      ],
      [
        'Ministerio de Desarrollo Social',
        'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/comunicado-sobre-activacion-protocolos-monitoreo-respuesta-pertinentes-ley',
      ],
    ],
  },
  {
    id: 'dedicacion',
    fecha: '2025-04-03',
    nombre: 'Udelar · Dedicación Total',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Contraseñas de seis funcionarios',
    riesgo: 'Alto',
    guias: ['clave'],
    texto:
      'La Universidad de la República confirmó que quedaron comprometidas seis contraseñas de funcionarios con permisos para publicar en el sitio del programa. Aclaró que la información difundida sobre docentes era en su mayoría pública y descartó el acceso a usuarios y contraseñas de docentes y evaluadores.',
    fuentes: [
      [
        'Telenoche · Respuesta de la Udelar',
        'https://www.telenoche.com.uy/nacionales/udelar-aclaro-que-informacion-docentes-filtrada-hackers-son-mayormente-datos-que-ya-eran-publicos',
      ],
      [
        'Montevideo Portal · Reporte inicial',
        'https://www.montevideo.com.uy/Ciencia-y-Tecnologia/Hackers-pusieron-a-la-venta-datos-personales-de-mas-de-500-docentes-de-la-Udelar-uc919429',
      ],
    ],
    busqueda: 'Universidad de la República',
  },
  {
    id: 'visas',
    fecha: '2025-03-26',
    nombre: 'Solicitudes de visa a Uruguay',
    entidad: null,
    sector: 'Gobierno',
    datos: 'Pasaportes y documentos con foto',
    riesgo: 'Alto',
    guias: ['identidad', 'privacidad'],
    texto:
      'Telenoche informó que se divulgaron más de 15.000 solicitudes con nombres, datos de pasaporte e identificaciones con foto. El Ministerio del Interior descartó que se hubieran extraído de su plataforma. El origen sigue sin confirmarse.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/nacionales/filtracion-datos-la-direccion-migraciones-exponen-mas-15000-solicitudes-visa-uruguay-n5382060',
      ],
      [
        'Telenoche · Respuesta de Interior',
        'https://www.telenoche.com.uy/nacionales/ministerio-del-interior-descarto-hackeo-filtraciones-datos-vinculadas-organismos-del-estado-n5382507',
      ],
    ],
    busqueda: 'migraciones nombres',
  },
  {
    id: 'mides',
    busqueda: 'Ministerio de Desarrollo Social',
    fecha: '2025-03-19',
    nombre: 'MIDES',
    entidad: 'MIDES',
    sector: 'Gobierno',
    icono: 'gobierno.png',
    datos: 'Cédulas, libretas de conducir y correos',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'El Ministerio de Desarrollo Social confirmó la exposición de información. Al día siguiente, El País informó que verificó 264 documentos internos. Encontró nombres, cédulas, libretas de conducir y correos electrónicos. No hay una cifra confirmada de personas afectadas.',
    fuentes: [
      [
        'Ministerio de Desarrollo Social',
        'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/comunicado-sobre-investigacion-incidentes-seguridad-informacion',
      ],
      [
        'El País · Documentos expuestos',
        'https://www.elpais.com.uy/informacion/sociedad/mides-investiga-junto-a-agesic-la-divulgacion-de-documentos-sensibles-tras-el-hackeo-a-la-dinacia',
      ],
    ],
  },
  {
    id: 'dinacia',
    fecha: '2025-03-19',
    nombre: 'DINACIA',
    entidad: 'DINACIA',
    sector: 'Gobierno',
    datos: 'Celular y foto publicados en la web',
    riesgo: 'Medio',
    guias: ['contacto', 'privacidad'],
    texto:
      'Alguien alteró la página de la Dirección Nacional de Aviación Civil e Infraestructura Aeronáutica y publicó el celular personal y una foto del presidente de la República. La publicación no demuestra que los datos salieran de una base del organismo.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/mides-investiga-filtracion-nombres-y-cedulas-que-fueron-divulgados-la-deep-web-n972388',
      ],
    ],
    icono: 'gobierno.png',
    busqueda: 'teléfono aviación civil',
  },
  {
    id: 'agesic',
    fecha: '2025-02-13',
    nombre: 'Agesic · Atención a la Ciudadanía',
    entidad: 'Agesic',
    sector: 'Gobierno',
    datos: 'Teléfonos y correos de Atención a la Ciudadanía',
    riesgo: 'Medio',
    guias: ['contacto'],
    texto:
      'Agesic confirmó la filtración de información del servicio de Atención a la Ciudadanía. Según El Telégrafo, se ofrecían teléfonos y correos. La cifra de registros no se verificó.',
    fuentes: [
      [
        'El Telégrafo',
        'https://www.eltelegrafo.com/2025/02/en-el-dia-de-la-internet-segura-se-conocio-robo-de-datos-a-agesic/',
      ],
      [
        'Montevideo Portal · Resultados de la investigación',
        'https://www.montevideo.com.uy/Noticias/Agesic-explico-los-primeros-resultados-de-informe-sobre-filtracion-de-datos--que-paso--uc915490',
      ],
    ],
    icono: 'gobierno.png',
  },
  {
    id: 'msp',
    fecha: '2024-12-26',
    nombre: 'MSP',
    entidad: 'MSP',
    sector: 'Salud',
    datos: 'Correos de funcionarios y otras personas',
    riesgo: 'Bajo',
    guias: ['contacto'],
    texto:
      'El Observador informó de la publicación de más de 2.000 direcciones de correo de funcionarios y otras personas vinculadas al Ministerio de Salud Pública. La fuente no informa de una exposición de historias clínicas.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    busqueda: 'Ministerio de Salud Pública',
    icono: 'gobierno.png',
  },
  {
    id: 'consultas',
    fecha: '2024-12-26',
    nombre: 'Trámites del Estado',
    entidad: null,
    sector: 'Gobierno',
    datos: 'Nombres y fechas de nacimiento',
    riesgo: 'Medio',
    guias: ['identidad', 'privacidad'],
    texto:
      'Según El Observador, en setiembre de 2024 se difundió un acceso que permitía consultar nombres completos y fechas de nacimiento a partir de la cédula. No se sabe cuántas consultas hubo ni hay constancia de que se copiara una base completa.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
      [
        'El Observador · Antecedentes',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/estas-son-las-falsas-filtraciones-pampaleaks-las-cedulas-y-un-supermercado-n6045146/amp',
      ],
      [
        'El Observador · Consultas en trámites públicos',
        'https://www.elobservador.com.uy/nota/el-riesgo-de-tu-cedula-publica-la-opinion-oficial-y-de-expertos-en-seguridad-informatica-20244151290',
      ],
    ],
    busqueda: 'identidad',
  },
  {
    id: 'cuentas',
    fecha: '2024-12-04',
    nombre: 'Usuarios de DGI y República AFAP',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Accesos a cuentas personales',
    riesgo: 'Alto',
    guias: ['clave', 'privacidad'],
    texto:
      'El Observador informó que se ofrecían accesos a cuentas de usuarios. El CERTuy descartó que se hubiera comprometido la infraestructura de la DGI o de República AFAP. Se desconoce el alcance de la oferta.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/hackers-accedieron-cuentas-usuarios-la-dgi-y-republica-afap-y-aseguran-poder-hacer-tramites-su-nombre-n5973497',
      ],
    ],
    pendiente: true,
    busqueda: 'Dirección General Impositiva credenciales',
  },
  {
    id: 'afap',
    fecha: '2024-11-19',
    nombre: 'República AFAP',
    entidad: 'República AFAP',
    sector: 'Seguridad social',
    datos: 'Datos de afiliados del BPS',
    riesgo: 'Medio',
    guias: ['privacidad'],
    texto:
      'Empleados de República AFAP compraron datos de trabajadores a un funcionario del BPS para captar afiliados. El caso se hizo público en 2021. La URCDP constató la comunicación indebida y el uso de datos sin consentimiento en su resolución de 2024.',
    fuentes: [
      [
        'URCDP · Resolución 37/024',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-37024-denuncia',
      ],
      [
        'El País · Investigación de 2021',
        'https://www.elpais.com.uy/informacion/sociedad/republica-afap-desvinculo-a-14-empleados-que-compraban-informacion-confidencial',
      ],
    ],
    medida: 'Mantener actualizadas las medidas de protección',
    busqueda: 'Banco de Previsión Social trabajadores',
  },
  {
    id: 'eldorado',
    fecha: '2024-11-15',
    nombre: 'Supermercados El Dorado',
    entidad: 'Supermercados El Dorado',
    sector: 'Comercio',
    datos: 'Carnés de salud, transferencias y cheques',
    riesgo: 'Alto',
    guias: ['salud', 'banco'],
    texto:
      'El Observador verificó la publicación de documentos del personal, incluidos carnés de salud, y de transferencias y cheques de clientes y proveedores. No se conoce la cantidad de personas afectadas ni se confirmó que los carnés incluyeran diagnósticos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/hackearon-al-supermercado-el-dorado-y-filtraron-mas-18-gb-informacion-comercial-y-empleados-n5970337',
      ],
    ],
  },
  {
    id: 'paysandu',
    fecha: '2024-08-01',
    nombre: 'Intendencia de Paysandú',
    entidad: 'Intendencia de Paysandú',
    sector: 'Gobierno',
    datos: 'Sistemas de tributos y sueldos bloqueados',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'El ataque del 24 de julio afectó la gestión de tributos y la liquidación de sueldos. El 16 de octubre la Intendencia informó que había recuperado los datos cifrados. No se pudo determinar si también se copiaron datos.',
    fuentes: [
      [
        'El Telégrafo',
        'https://www.eltelegrafo.com/2024/08/director-de-agesic-sabemos-poco-aun-sobre-el-ciberataque/',
      ],
      [
        'Intendencia de Paysandú',
        'https://www.paysandu.gub.uy/2024/10/16/la-intendencia-restablecio-sus-sistemas-y-retoma-cobranza-de-tributos/',
      ],
    ],
    pendiente: true,
  },
  {
    id: 'erikson',
    fecha: '2024-05-15',
    nombre: 'Liceo Erik Erikson',
    entidad: 'Liceo Erik Erikson',
    sector: 'Educación',
    datos: 'Archivos académicos de estudiantes',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'Según la prensa, se ofrecieron a la venta unos 300 archivos atribuidos al liceo con datos personales y académicos de menores de edad. Las fuentes citadas no confirman de forma independiente el contenido de los archivos.',
    fuentes: [
      [
        'Infobae',
        'https://www.infobae.com/america/america-latina/2024/05/15/advierten-en-uruguay-por-el-crecimiento-de-las-extorsiones-de-datos-tras-hackeos-un-colegio-fue-afectado/',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/advierten-el-crecimiento-uruguay-data-extortion-afecto-un-liceo-privado-montevideo-n5939084',
      ],
    ],
    busqueda: 'menores expedientes',
    pendiente: true,
  },
  {
    id: 'santander',
    fecha: '2024-05-14',
    nombre: 'Santander',
    entidad: 'Santander',
    sector: 'Banca',
    icono: 'santander.png',
    datos: 'Información de clientes y personal',
    riesgo: 'Sin evaluar',
    guias: ['banco', 'contacto'],
    texto:
      'Santander informó que alguien accedió sin autorización a una base alojada por un proveedor. Incluía información de clientes en Uruguay, de empleados del grupo y de algunos exempleados. El banco descartó la exposición de movimientos y claves de banca en línea. No precisó cuántos clientes de Uruguay figuraban.',
    fuentes: [['Banco Santander', 'https://www.santander.com/es/stories/comunicado']],
  },
  {
    id: 'colibri',
    fecha: '2024-04-09',
    nombre: 'Udelar · Colibrí',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Datos familiares y financieros en una tesis',
    riesgo: 'Alto',
    guias: ['privacidad', 'banco'],
    texto:
      'Una denuncia señaló que una tesis publicada en el repositorio de la Universidad de la República incluía nombres, domicilio, ocupaciones, propiedades e información financiera de una familia. La universidad informó que retiró los datos de la denunciante.',
    fuentes: [
      [
        'URCDP · Resolución 4/024',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-4024-denuncia',
      ],
    ],
    medida: 'Ajustar las políticas de privacidad e informar a los autores',
    busqueda: 'universidad de la república nombres domicilio ocupaciones propiedades',
  },
  {
    id: 'fotos-cedulas',
    fecha: '2024-04-01',
    nombre: 'Fotos de cédulas uruguayas',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Frente y dorso de documentos',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'El Observador informó de la publicación de más de cien fotos de cédulas de identidad, incluidas las de menores de edad. El director de Identificación Civil descartó que salieran de ese organismo. Se desconoce el origen.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackers-publicaron-mas-de-100-fotos-de-cedulas-de-identidad-2024411118',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeo-de-fotos-de-mas-de-100-cedulas-como-te-puede-afectar-y-que-tener-en-cuenta-cuando-envias-una-202442154615',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    busqueda: 'menores documentos de identidad',
  },
  {
    id: 'flores',
    fecha: '2024-04-01',
    nombre: 'Intendencia de Flores',
    entidad: 'Intendencia de Flores',
    sector: 'Gobierno',
    datos: 'Usuarios y contraseñas',
    riesgo: 'Alto',
    guias: ['clave'],
    texto:
      'El Observador informó que se accedió a bases de datos de la Intendencia con usuarios y contraseñas. No hay constancia de que las fotos de cédulas publicadas por esas fechas procedan de la Intendencia.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackers-publicaron-mas-de-100-fotos-de-cedulas-de-identidad-2024411118',
      ],
    ],
  },
  {
    id: 'antel-app',
    fecha: '2023-12-22',
    nombre: 'Antel · Aplicación móvil',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    datos: 'Cédulas, teléfonos y datos del contrato',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'El Observador informó que en mayo de 2023 quedaron expuestos 5.259 archivos con datos de clientes de la aplicación móvil. Incluían documentos de identidad, teléfonos, tipo de contrato y uso de la línea.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeos-en-uruguay-en-2023-asi-fueron-las-filtraciones-que-desnudaron-fallas-de-ciberseguridad-202312211540',
      ],
    ],
    icono: 'antel.ico',
    busqueda: 'miantel app',
  },
  {
    id: 'portal',
    fecha: '2023-12-22',
    nombre: 'Montevideo Portal',
    entidad: 'Montevideo Portal',
    sector: 'Medios',
    datos: 'Celulares y correos electrónicos',
    riesgo: 'Medio',
    guias: ['contacto'],
    texto:
      'Según el recuento de El Observador, en marzo de 2023 se filtraron números de celular y direcciones de correo vinculados a Montevideo Portal. No se precisó la cantidad de personas distintas.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeos-en-uruguay-en-2023-asi-fueron-las-filtraciones-que-desnudaron-fallas-de-ciberseguridad-202312211540',
      ],
    ],
  },
  {
    id: 'posgrados',
    fecha: '2023-12-22',
    nombre: 'Udelar · Posgrados',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Correos, contraseñas y formación académica',
    riesgo: 'Alto',
    guias: ['clave', 'contacto'],
    texto:
      'Según El Observador, en marzo de 2023 se publicaron correos, contraseñas, códigos de activación, direcciones IP e información sobre la formación de usuarios de la plataforma de posgrados de la Universidad de la República.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeos-en-uruguay-en-2023-asi-fueron-las-filtraciones-que-desnudaron-fallas-de-ciberseguridad-202312211540',
      ],
    ],
    busqueda: 'universidad de la república claves direcciones IP códigos de activación',
  },
  {
    id: 'antel',
    fecha: '2023-11-28',
    nombre: 'Antel',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    icono: 'antel.ico',
    datos: 'Datos de varias instituciones',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La URCDP documentó el acceso y la copia de datos personales de varias instituciones. Antel detectó el incidente el 3 de agosto de 2021. La resolución no fija una cantidad de personas afectadas.',
    sancion: 'Apercibimiento',
    fuentes: [
      [
        'URCDP · Resolución 65/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-65023',
      ],
    ],
    medida:
      'Presentar en 30 días hábiles un informe actualizado de las medidas adoptadas y la evaluación de impacto',
  },
  {
    id: 'caja',
    fecha: '2023-11-21',
    nombre: 'Caja de Profesionales',
    entidad: 'Caja de Profesionales',
    sector: 'Seguridad social',
    datos: 'Datos de otra persona al iniciar sesión',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'Un usuario podía ver datos de quien había cerrado sesión antes. La Caja corrigió el problema. La URCDP constató que la entidad no avisó a las personas afectadas ni al regulador. La resolución no especifica los datos ni cuántas personas quedaron expuestas.',
    fuentes: [
      [
        'URCDP · Resolución 61/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-61023',
      ],
    ],
    medida: 'Ajustar procedimientos y políticas',
    busqueda: 'CJPPU Caja de Jubilaciones y Pensiones de Profesionales Universitarios',
  },
  {
    id: 'geocom',
    fecha: '2023-11-06',
    nombre: 'Geocom',
    entidad: 'Geocom',
    sector: 'Pagos',
    datos: 'Pasaportes y documentos administrativos',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'El Observador verificó la publicación de pasaportes de varias nacionalidades y documentos administrativos tras el incidente del 6 de octubre. Según un analista citado por El País, había pasaportes uruguayos. Geocom informó que no detectó exposición de datos de tarjetas.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/negocios/que-dijo-geocom-ante-la-filtracion-de-documentos-de-clientes-debido-a-un-ciberataque',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeos-en-uruguay-en-2023-asi-fueron-las-filtraciones-que-desnudaron-fallas-de-ciberseguridad-202312211540',
      ],
    ],
  },
  {
    id: 'guyer',
    busqueda: 'documentos identidad',
    fecha: '2023-09-01',
    nombre: 'Guyer & Regules',
    entidad: 'Guyer & Regules',
    sector: 'Servicios jurídicos',
    datos: 'Pasaportes y recibos de sueldo',
    riesgo: 'Alto',
    guias: ['identidad', 'privacidad'],
    texto:
      'El Observador informó que se publicaron pasaportes, recibos de sueldo y acuerdos de confidencialidad. El estudio jurídico comunicó que investigaba el alcance del incidente. En febrero de 2024, El Observador informó que se había retirado la publicación. Eso no permite saber si se eliminaron las copias.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackearon-informacion-del-estudio-juridico-guyer-regules-y-piden-us-300-000-de-rescate-202391131453',
      ],
      [
        'Subrayado',
        'https://www.subrayado.com.uy/estudio-juridico-fue-victima-ciberataque-y-hackers-exigen-usd-300000-no-divulgar-informacion-n924793',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/grupo-de-hackers-mas-danino-del-mundo-desmantelado-por-operacion-policial-internacional-2024220132944',
      ],
    ],
  },
  {
    id: 'farmashop',
    fecha: '2023-08-01',
    nombre: 'Farmashop',
    entidad: 'Farmashop',
    sector: 'Comercio',
    datos: 'Teléfono en el formulario de un sorteo',
    riesgo: 'Medio',
    guias: ['contacto'],
    texto:
      'Durante unas horas, el formulario de un sorteo mostró datos de una usuaria, entre ellos su teléfono. La empresa retiró el formulario y notificó a la URCDP.',
    fuentes: [
      [
        'URCDP · Resolución 43/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-43023-0',
      ],
    ],
    medida: 'Revisar los procesos e informar las medidas adoptadas',
    busqueda: 'COBOE',
  },
  {
    id: 'mides-2023',
    fecha: '2023-08-01',
    nombre: 'MIDES',
    entidad: 'MIDES',
    sector: 'Gobierno',
    datos: 'Datos de una investigación interna',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La URCDP dio por probadas filtraciones de información reservada de una investigación administrativa dentro del Ministerio de Desarrollo Social.',
    fuentes: [
      [
        'URCDP · Resolución 40/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-40023',
      ],
    ],
    medida: 'Ajustar los procedimientos internos',
    busqueda: 'Ministerio de Desarrollo Social',
    icono: 'gobierno.png',
  },
  {
    id: 'mtop',
    busqueda: 'Ministerio de Transporte y Obras Públicas',
    fecha: '2023-07-11',
    nombre: 'MTOP',
    entidad: 'MTOP',
    sector: 'Gobierno',
    icono: 'gobierno.png',
    datos: 'Documentos internos con datos personales',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La URCDP documentó que se publicaron archivos de oficinas del Ministerio de Transporte y Obras Públicas con datos personales tras un incidente en octubre de 2022. No se determinó cuántas personas quedaron expuestas.',
    medida: 'Ajuste de procedimientos y designación de un delegado',
    fuentes: [
      [
        'URCDP · Resolución 36/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-36023',
      ],
      [
        'URCDP · Resolución 36/023 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/2023-08/Res%2036-2023.pdf',
      ],
    ],
  },
  {
    id: 'liceo59',
    fecha: '2023-07-11',
    nombre: 'Liceo N.º 59',
    entidad: 'Liceo N.º 59',
    sector: 'Educación',
    datos: 'Lista de nombres, apellidos y cédulas',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'El liceo exhibió en una cartelera una lista de personas habilitadas para cursos con nombres, apellidos y cédulas. La URCDP distinguió esa publicación de la posterior difusión de una foto en Facebook, que no hizo el liceo.',
    fuentes: [
      [
        'URCDP · Resolución 34/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-34023',
      ],
    ],
    medida: 'Reducir los datos publicados y recomendar a ANEP que elabore un protocolo',
    busqueda: 'ANEP liceo 59',
  },
  {
    id: 'ursec',
    fecha: '2023-06-06',
    nombre: 'URSEC · Registro No Llame',
    entidad: 'URSEC',
    sector: 'Telecomunicaciones',
    datos: 'Correos de denunciantes a la vista',
    riesgo: 'Bajo',
    guias: ['contacto'],
    texto:
      'El 26 de diciembre de 2022 la URSEC envió un mensaje que dejó visibles para sus destinatarios las direcciones de correo de otras personas que habían presentado denuncias.',
    fuentes: [
      [
        'URCDP · Resolución 26/023',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-26023',
      ],
    ],
    medida: 'Revisar los procedimientos internos',
  },
  {
    id: 'casmu',
    fecha: '2023-05-22',
    nombre: 'CASMU · Emergencia móvil',
    entidad: 'CASMU',
    sector: 'Salud',
    datos: 'Cédulas, contactos y planes de la emergencia móvil',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'En mayo de 2023 volvió a ofrecerse una planilla de la emergencia móvil 1727 que circulaba desde 2022. Incluía cédulas, fechas de nacimiento, teléfonos, correos, domicilios y planes. Los 202.574 registros podrían incluir duplicados y exafiliados. El CASMU atribuyó el hecho al uso indebido de una planilla y descartó una intrusión.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/filtran-datos-de-200-mil-usuarios-de-la-emergencia-medica-del-casmu-y-hackers-los-ponen-a-la-venta-en-internet-202352295653',
      ],
    ],
    busqueda: '1727 fechas de nacimiento domicilios correos teléfonos',
  },
  {
    id: 'docentes',
    fecha: '2023-05-22',
    nombre: 'Datos de docentes',
    entidad: null,
    sector: 'Educación',
    datos: 'Cédulas y departamentos de trabajo',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'El Observador informó que circulaba una base con nombres, apellidos, cédulas y departamentos de trabajo de 40.152 docentes. La fuente no identifica de qué institución salió.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/filtran-datos-de-200-mil-usuarios-de-la-emergencia-medica-del-casmu-y-hackers-los-ponen-a-la-venta-en-internet-202352295653',
      ],
    ],
    busqueda: 'nombres apellidos',
  },
  {
    id: 'listado-2023',
    fecha: '2023-05-22',
    nombre: 'Listado de datos de uruguayos',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Cédulas, celulares y fechas de nacimiento',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'El Observador informó que circulaba una base con unos 100.152 registros de nombre completo, cédula, celular y fecha de nacimiento. No identificó la fuente de esa base.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/filtran-datos-de-200-mil-usuarios-de-la-emergencia-medica-del-casmu-y-hackers-los-ponen-a-la-venta-en-internet-202352295653',
      ],
    ],
    busqueda: 'nombres teléfonos',
  },
  {
    id: 'inscripcion',
    fecha: '2022-12-29',
    nombre: 'Inscripción escolar',
    entidad: null,
    sector: 'Educación',
    datos: 'Datos médicos de un menor',
    riesgo: 'Muy alto',
    guias: ['salud', 'privacidad'],
    texto:
      'Una profesional comunicó información médica de un menor a un centro educativo sin autorización escrita de sus padres. La resolución sobre el recurso de la profesional no identifica públicamente a las partes.',
    fuentes: [
      [
        'URCDP · Resolución 46/022',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-46022',
      ],
    ],
    sancion:
      'Apercibimiento. La URCDP rechazó la revocación y elevó el recurso jerárquico a Presidencia',
  },
  {
    id: 'inau',
    fecha: '2022-12-19',
    nombre: 'INAU',
    entidad: 'INAU',
    sector: 'Gobierno',
    datos: 'Trayectorias de niños y adolescentes',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'El Instituto del Niño y Adolescente del Uruguay confirmó la publicación de datos personales y de la trayectoria de menores en el instituto. No confirmó el número de registros anunciado ni su vigencia.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/abdala-dijo-la-filtracion-de-datos-del-inau-preocupa-y-no-debio-haber-pasado--20221219121910',
      ],
    ],
    busqueda: 'Instituto del Niño y Adolescente del Uruguay menores',
  },
  {
    id: 'motociclo',
    fecha: '2021-11-25',
    nombre: 'Motociclo · Sancor Seguros',
    entidad: 'Motociclo y Sancor Seguros',
    sector: 'Comercio',
    datos: 'Datos de un cliente para ofrecer seguros',
    riesgo: 'Medio',
    guias: ['contacto'],
    texto:
      'La URCDP constató que Motociclo compartió datos de un cliente sin su autorización para ofrecerle seguros de Sancor.',
    fuentes: [
      [
        'URCDP · Resolución 49/021',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-49021',
      ],
    ],
    sancion: 'Apercibimiento a ambas empresas',
  },
  {
    id: 'salto',
    fecha: '2021-11-25',
    nombre: 'Intendencia de Salto',
    entidad: 'Intendencia de Salto',
    sector: 'Gobierno',
    datos: 'Datos en un pedido de información pública',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'Una persona denunció que la Intendencia publicó sus datos junto con un pedido de acceso a la información. La resolución no especifica qué datos aparecían.',
    fuentes: [
      [
        'URCDP · Resolución 48/021',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-48021',
      ],
    ],
    medida: 'Proteger los datos de los solicitantes al publicar los expedientes',
  },
  {
    id: 'mi-casa',
    fecha: '2021-07-06',
    nombre: 'Mi Casa',
    entidad: 'Mi Casa',
    sector: 'Comercio',
    datos: 'Contacto de un cliente tras una compra',
    riesgo: 'Medio',
    guias: ['contacto'],
    texto:
      'Después de una compra, Microfinanzas del Uruguay llamó al cliente para ofrecerle servicios. La URCDP observó a Mi Casa por tratar y comunicar datos sin consentimiento.',
    fuentes: [
      [
        'URCDP · Resolución 28/021',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-28021',
      ],
    ],
    sancion: 'Observación',
    busqueda: 'Microfinanzas del Uruguay',
  },
  {
    id: 'dnic',
    fecha: '2021-02-12',
    nombre: 'Identificación Civil',
    entidad: 'Identificación Civil',
    sector: 'Gobierno',
    datos: 'Datos de pasaportes, fotos y firmas',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'Interior informó de un incidente de diciembre de 2020 en la Dirección Nacional de Identificación Civil. En julio de 2022 se informó que alcanzó datos de pasaportes de 84.001 personas, incluidos nombres, fotos, firmas y fechas de emisión y vigencia. No se pudo determinar si se extrajeron del organismo.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/nacionales/direccion-de-identificacion-civil-sufrio-un-incidente-de-ciberseguridad',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeo-a-identificacion-civil-afecto-a-84-000-personas-y-autoridades-desconocen-alcance-real-del-ataque-202279162616',
      ],
      [
        'El País',
        'https://www.elpais.com.uy/informacion/politica/nadie-va-a-ser-detenido-porque-alguien-clono-su-pasaporte-dijo-director-de-identificacion-civil',
      ],
    ],
    busqueda: 'DNIC Dirección Nacional de Identificación Civil Interior nombres',
    icono: 'gobierno.png',
  },
  {
    id: 'ues',
    fecha: '2020-12-08',
    nombre: 'UES',
    entidad: 'UES',
    sector: 'Logística',
    datos: 'Envíos, domicilios y datos de tarjetas',
    riesgo: 'Alto',
    guias: ['banco', 'contacto'],
    texto:
      'La URCDP acreditó que un usuario pudo acceder a nombres, domicilios, información de tarjetas y números de juicios en el servicio de envíos. No consta una difusión masiva.',
    fuentes: [
      [
        'URCDP · Resolución 59/020',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-59020',
      ],
    ],
    sancion: 'Multa de 12.001 UI',
    busqueda: 'nombres tarjetas de crédito números de juicios',
  },
  {
    id: 'pesca',
    fecha: '2020-06-02',
    nombre: 'Club de Pesca UTE-ANTEL',
    entidad: 'Club de Pesca UTE-ANTEL',
    sector: 'Deporte',
    datos: 'Nombre y datos de un juicio laboral',
    riesgo: 'Medio',
    guias: ['privacidad'],
    texto:
      'El club publicó en su sitio el nombre de una exempleada y datos sobre un juicio y un acuerdo laboral.',
    fuentes: [
      [
        'URCDP · Resolución 34/020',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-34020',
      ],
    ],
    sancion: 'Apercibimiento al club',
  },
  {
    id: 'dac',
    fecha: '2020-02-18',
    nombre: 'Grupo Agencia DAC',
    entidad: 'Grupo Agencia DAC',
    sector: 'Logística',
    datos: 'Cédulas, firmas y datos de envíos',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'El seguimiento de encomiendas permitía ver nombres, domicilios, cédulas y firmas de otras personas. La URCDP ordenó corregir el problema.',
    fuentes: [
      [
        'URCDP · Resolución 5/020',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-5020',
      ],
    ],
    sancion: 'Apercibimiento a las cuatro empresas del grupo',
    busqueda: 'nombres domicilios',
  },
  {
    id: 'padron',
    fecha: '2019-09-24',
    nombre: 'Listados de documentos',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Nombres, cédulas y credenciales cívicas',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'Un sitio publicó dos listas de acceso libre. Una vinculaba nombres y apellidos con credenciales cívicas y la otra con números de cédula. La URCDP ordenó retirar el acceso a ambas.',
    fuentes: [
      [
        'URCDP · Resolución 45/019',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/comunicacion/publicaciones/resoluciones-dictamenes-informes-2019/resoluciones/resolucion-45019-24',
      ],
    ],
    medida: 'Retirar el acceso a la información',
    busqueda: 'padrón electoral',
  },
  {
    id: 'control-kilos',
    fecha: '2019-05-28',
    nombre: 'Control Kilos',
    entidad: 'Control Kilos',
    sector: 'Salud',
    datos: 'Certificados médicos de una exempleada',
    riesgo: 'Muy alto',
    guias: ['salud', 'privacidad'],
    texto:
      'En julio de 2018 se publicaron certificados médicos de una exempleada sin su autorización. La URCDP sancionó al responsable de la publicación.',
    fuentes: [
      [
        'URCDP · Resolución 25/019',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/comunicacion/publicaciones/resoluciones-dictamenes-informes-2019/resoluciones/resolucion-25019-28',
      ],
    ],
    sancion: 'Multa de 12.001 UI',
  },
  {
    id: 'cash',
    fecha: '2019-05-14',
    nombre: 'Cash',
    entidad: 'Cash',
    sector: 'Servicios financieros',
    datos: 'Cuotas, refinanciación y pagos',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'La empresa informó por teléfono a un tercero sobre cuotas, refinanciación y pagos de un cliente sin verificar la identidad de quien llamaba.',
    fuentes: [
      [
        'URCDP · Resolución 22/019',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/comunicacion/publicaciones/resoluciones-dictamenes-informes-2019/resoluciones/resolucion-22019-14',
      ],
    ],
    sancion: 'Multa de 6.001 UI',
  },
  {
    id: 'psicologia',
    fecha: '2019-04-23',
    nombre: 'Udelar · Psicología',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Calificaciones publicadas en EVA',
    riesgo: 'Medio',
    guias: ['privacidad'],
    texto:
      'La Facultad de Psicología publicó calificaciones en la plataforma EVA sin consentimiento. La URCDP recomendó que los estudiantes pudieran optar por otra vía para recibir sus notas.',
    fuentes: [
      [
        'URCDP · Resolución 15/019',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/comunicacion/publicaciones/resoluciones-dictamenes-informes-2019/resoluciones/resolucion-15019-23',
      ],
    ],
    medida: 'Solicitar consentimiento y ofrecer alternativas',
    busqueda: 'Universidad de la República notas académicas',
  },
  {
    id: 'ovatsol',
    fecha: '2019-04-02',
    nombre: 'Ovatsol',
    entidad: 'Ovatsol',
    sector: 'Logística',
    datos: 'Cédulas, firmas, teléfonos y domicilios',
    riesgo: 'Alto',
    guias: ['identidad', 'contacto'],
    texto:
      'Se podían consultar nombres, teléfonos, correos, cédulas, direcciones y firmas de clientes. La empresa corrigió el problema. La URCDP no constató perjuicios a terceros.',
    fuentes: [
      [
        'URCDP · Resolución 11/019',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/comunicacion/publicaciones/resoluciones-dictamenes-informes-2019/resoluciones/resolucion-11019-2',
      ],
    ],
    sancion: 'Apercibimiento',
    busqueda: 'nombres correos direcciones',
  },
  {
    id: 'circulo',
    fecha: '2017-09-14',
    nombre: 'Círculo Católico',
    entidad: 'Círculo Católico',
    sector: 'Salud',
    datos: 'Listado de pacientes e historias clínicas',
    riesgo: 'Muy alto',
    guias: ['salud'],
    texto:
      'Según Subrayado, un tercero admitió ante la Justicia que accedió al listado de pacientes y a historias clínicas, y amenazó con publicarlos. La fuente no confirma una publicación masiva ni el número de pacientes.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/hacker-exigio-dinero-no-revelar-lista-pacientes-cancer-y-vih-n70727',
      ],
    ],
  },
  {
    id: 'brou',
    fecha: '2008-08-16',
    nombre: 'BROU',
    entidad: 'BROU',
    sector: 'Banca',
    datos: 'Datos de cuentas bancarias',
    riesgo: 'Alto',
    guias: ['banco', 'privacidad'],
    texto:
      'Un funcionario del Banco República entregó a un periodista información de cuentas de clientes durante la crisis de 2002. El banco lo destituyó en 2003. El País informó en 2008 que el Tribunal de lo Contencioso Administrativo confirmó la destitución.',
    fuentes: [
      ['El País', 'https://www.elpais.com.uy/informacion/la-infidencia-que-costo-una-destitucion'],
    ],
    busqueda: 'Banco República Oriental del Uruguay',
  },
]
