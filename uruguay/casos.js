const urcdp = 'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/'

export const casos = [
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
      'Policías y personal de salud compartieron información reservada de víctimas de siniestros de tránsito con intermediarios que buscaban captar clientes. Entre los datos había teléfonos, domicilios y documentación médica. La Justicia condenó a varios participantes.',
    fuentes: [
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Noticias/Caso-Caranchos-condenaron-a-cuatro-policias-una-abogada-y-tres-trabajadores-de-la-salud-uc985170',
      ],
      [
        'Fiscalía General de la Nación',
        'https://www.gub.uy/fiscalia-general-nacion/comunicacion/noticias/diez-personas-fueron-condenadas-asociacion-para-delinquir-entre-otros-delitos',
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
      'El Ministerio del Interior informó de una condena por divulgar datos personales de ciudadanos uruguayos en redes sociales. El comunicado no identifica de dónde salieron los datos ni qué información se publicó.',
    fuentes: [
      [
        'Ministerio del Interior',
        'https://www.gub.uy/ministerio-interior/comunicacion/noticias/condenado-ocho-meses-prision-filtrar-datos-personales-ciudadanos',
      ],
    ],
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
      'La Unidad Reguladora y de Control de Datos Personales (URCDP) constató que se comunicaron datos personales sin consentimiento. La denuncia también mencionaba imágenes.',
    sancion: 'Apercibimiento',
    fuentes: [['URCDP · Resolución 17/026', urcdp + 'resolucion-n-17026-denuncia']],
  },
  {
    id: 'tuid',
    busqueda: 'biometría identidad digital',
    fecha: '2026-05-15',
    nombre: 'Antel · TuID',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    icono: 'tuid.png',
    datos: 'Posible exposición de huellas dactilares',
    riesgo: 'Muy alto',
    guias: ['identidad', 'privacidad'],
    texto:
      'Antel confirmó un acceso sin autorización a TuID. Podrían haberse expuesto rasgos de la huella dactilar de hasta 163 personas que se registraron entre febrero y octubre de 2020. Antel descartó que se expusieran contraseñas o el PIN de firma.',
    fuentes: [
      [
        'Antel · Comunicado sobre TuID',
        'https://antel.com.uy/institucional/sala-de-prensa/comunicados/comunicado-tuid',
      ],
    ],
  },
  {
    id: 'florida',
    fecha: '2026-03-10',
    nombre: 'Junta Departamental de Florida',
    entidad: 'Junta Departamental de Florida',
    sector: 'Gobierno',
    datos: 'Archivos de la Junta, sin confirmar',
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
      'La URCDP constató que la empresa exhibió la imagen de una persona en un cartel a la vista del público sin su consentimiento.',
    sancion: 'Apercibimiento',
    fuentes: [['URCDP · Resolución 4/026', urcdp + 'resolucion-n-4026-denuncia']],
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
      'La universidad informó que se publicaron sin permiso datos de contacto que los usuarios podían consultar entre sí. Descartó el acceso a la base de datos de la universidad y la exposición de información académica, administrativa o sensible.',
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
    datos: 'Trámites en línea, alcance sin confirmar',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'La Corte Electoral confirmó un incidente en los trámites en línea. Su comunicado no confirmó las cifras ni las categorías de documentos que los atacantes dijeron haber obtenido.',
    fuentes: [
      [
        'Subrayado · Comunicado de la Corte Electoral',
        'https://www.subrayado.com.uy/ciberdelincuentes-afirman-haber-accedido-mas-620000-registros-corte-electoral-que-reconoce-el-ataque-n988401',
      ],
    ],
  },
  {
    id: 'mtss',
    busqueda: 'Ministerio de Trabajo y Seguridad Social documento de identidad apellido',
    fecha: '2025-06-06',
    nombre: 'MTSS · Vía Trabajo',
    entidad: 'MTSS',
    sector: 'Empleo',
    icono: 'gobierno.png',
    datos: 'Posibles cédulas y nombres completos',
    riesgo: 'Alto',
    guias: ['identidad'],
    texto:
      'El Ministerio de Trabajo y Seguridad Social confirmó una filtración en Vía Trabajo. El CERTuy informó de unos 350.800 registros que podrían incluir documento de identidad, nombre y apellido. Una persona puede figurar en más de un registro.',
    fuentes: [
      [
        'Ministerio de Trabajo y Seguridad Social',
        'https://www.gub.uy/ministerio-trabajo-seguridad-social/comunicacion/noticias/mtss-toma-medidas-tras-incidente-seguridad-via-trabajo',
      ],
    ],
  },
  {
    id: 'mides',
    busqueda: 'Ministerio de Desarrollo Social',
    fecha: '2025-03-19',
    nombre: 'MIDES',
    entidad: 'MIDES',
    sector: 'Gobierno',
    icono: 'gobierno.png',
    datos: 'Información sin detallar',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'El Ministerio de Desarrollo Social informó que quedó información expuesta y que investigaba el alcance junto con el CERTuy. El comunicado no detalla los datos ni la cantidad de personas afectadas.',
    fuentes: [
      [
        'Ministerio de Desarrollo Social',
        'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/comunicados/comunicado-sobre-investigacion-incidentes-seguridad-informacion',
      ],
    ],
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
      'Santander informó de un acceso sin autorización a una base de datos alojada por un proveedor. Incluía información de clientes en Uruguay y de personal del grupo. El banco descartó que la base contuviera movimientos o claves de banca en línea.',
    fuentes: [['Banco Santander', 'https://www.santander.com/es/stories/comunicado']],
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
    fuentes: [['URCDP · Resolución 65/023', urcdp + 'resolucion-n-65023']],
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
      'El Observador informó que se publicaron pasaportes, recibos de sueldo y acuerdos de confidencialidad. El estudio jurídico comunicó que investigaba el alcance del incidente.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackearon-informacion-del-estudio-juridico-guyer-regules-y-piden-us-300-000-de-rescate-202391131453',
      ],
      [
        'Subrayado',
        'https://www.subrayado.com.uy/estudio-juridico-fue-victima-ciberataque-y-hackers-exigen-usd-300000-no-divulgar-informacion-n924793',
      ],
    ],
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
        'URCDP · Resolución 36/023 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/2023-08/Res%2036-2023.pdf',
      ],
    ],
  },
]
