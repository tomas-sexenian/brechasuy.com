export const casos = [
  {
    id: 'midinero',
    fecha: '2026-12-22',
    nombre: 'MiDinero',
    entidad: 'MiDinero',
    sector: 'Pagos',
    datos: 'Posible acceso a saldos y cuentas de respaldo',
    riesgo: 'Alto',
    guias: ['banco', 'servicio'],
    texto:
      'MiDinero informó al Banco Central que el ciberataque afectó la aplicación, la web y las transferencias desde el 20 de diciembre. El 23 de diciembre, El Observador informó que los intrusos podrían haber visto los saldos de los usuarios y las cuentas que respaldaban esos fondos. MiDinero aseguró que los saldos quedaron intactos y que seguían disponibles los pagos con tarjeta, los retiros, las consultas y las recargas en cajeros. La empresa no confirmó la exposición de datos personales.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nacional/se-cayo-midinero-que-paso-la-app-la-web-y-las-transferencias-n6068012/amp',
      ],
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Noticias/Caida-de-MiDinero-BCU-emitio-comunicado-y-la-empresa-detallo-que-servicios-funcionan-uc986475',
      ],
      [
        'BCU · Primer comunicado',
        'https://www.bcu.gub.uy/Comunicaciones/Paginas/Detalle-Noticia.aspx?noticia=580&title=Comunicado-del-Banco-Central-del-Uruguay',
      ],
      [
        'BCU · Servicios disponibles',
        'https://www.bcu.gub.uy/Comunicaciones/Paginas/Detalle-Noticia.aspx?noticia=581&title=Comunicado-del-Banco-Central-del-Uruguay',
      ],
      [
        'RO Contenidos · 23 de diciembre',
        'https://www.ro.com.uy/2026/12/23/midinero-confirmo-que-fue-victima-de-un-ciberataque-y-aseguro-que-los-saldos-de-las-cuentas-no-fueron-afectados/',
      ],
      [
        'El Observador · Posible acceso a saldos',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/como-fue-el-ciberataque-que-golpeo-midinero-n6068113',
      ],
      [
        'El País · Comunicado del 23 de diciembre',
        'https://www.elpais.com.uy/negocios/noticias/midinero-vuelve-a-emitir-un-comunicado-sobre-el-ciberataque-pero-sigue-sin-decir-cuando-retoma-la-operativa',
      ],
    ],
    busqueda: 'incidente caída aplicación web transferencias ciberataque BCU Redpagos',
    pendiente: true,
  },
  {
    id: 'fvet',
    fecha: '2026-12-18',
    nombre: 'Udelar · Veterinaria',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Posible exposición de nombres, correos y accesos de EVA',
    riesgo: 'Alto',
    guias: ['clave', 'contacto'],
    texto:
      'Según El Observador, el 21 de noviembre de 2026 un tercero afirmó tener nombres, correos y datos de acceso de estudiantes y tutores de EVA. La Facultad de Veterinaria anunció que el 27 de noviembre restablecería todas las contraseñas de la plataforma por seguridad. La Facultad no confirmó la filtración ni vinculó el cambio de contraseñas con esa versión.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/asi-los-ciberdelincuentes-golpearon-al-estado-uruguayo-2026-y-uno-cayo-n6067570',
      ],
      [
        'Facultad de Veterinaria · Aviso para usuarios de EVA',
        'https://www.fvet.edu.uy/comunicado-para-usuarios-as-de-eva/',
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
    id: 'sgsp-maldonado',
    fecha: '2026-12-11',
    nombre: 'Interior · Policía de Maldonado',
    entidad: 'Ministerio del Interior',
    sector: 'Gobierno',
    datos: 'Nombre y registros policiales',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'Un policía de Maldonado entregó a un abogado el nombre completo de una persona y detalles de intervenciones que figuraban en el sistema policial (SGSP), con fechas y unidades. En otra consulta le pasó información sobre un vehículo. La Suprema Corte de Justicia dejó firme la condena del policía por revelación de secreto.',
    fuentes: [
      [
        'FM Gente',
        'https://www.fmgente.com.uy/noticias/mantuvo-condena-contra-policia-maldonado-85140.html',
      ],
    ],
    busqueda: 'SGSP Sistema de Gestión de Seguridad Pública vehículo',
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
    id: 'fnr',
    fecha: '2026-12-10',
    nombre: 'Fondo Nacional de Recursos',
    entidad: 'Fondo Nacional de Recursos',
    sector: 'Salud',
    datos: 'Posible exposición de datos en un servidor de correo',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'El FNR detectó el 9 de noviembre de 2026 un acceso no autorizado ocurrido entre octubre de 2022 y setiembre de 2023. Aisló el sistema y notificó al CERTuy y a la URCDP. No especificó qué datos personales podrían haberse visto afectados. Informó que no encontró actividad no autorizada reciente.',
    fuentes: [
      ['FNR · Comunicados', 'https://www.fnr.gub.uy/comunicados/'],
      [
        'FNR · Aviso del 10 de diciembre (PDF)',
        'https://www.fnr.gub.uy/wp-content/uploads/2026/12/Aviso-incidente-seguridad-informatica.pdf',
      ],
    ],
    busqueda: 'FNR',
    pendiente: true,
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
    id: 'casinos',
    fecha: '2026-11-26',
    nombre: 'Casinos del Estado',
    entidad: 'Casinos del Estado',
    sector: 'Gobierno',
    datos: 'Interrupción de tareas y cierre de salas',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Ministerio de Economía y Finanzas confirmó que el ataque del 21 de noviembre afectó las tareas administrativas. Las salas de Florida y Carmelo cerraron por precaución. La de Carmelo reabrió el 28 de noviembre, aunque en diciembre algunos servicios seguían afectados. El Ministerio no informó de una filtración de datos personales.',
    fuentes: [
      [
        'Ministerio de Economía y Finanzas',
        'https://www.gub.uy/ministerio-economia-finanzas/comunicacion/noticias/comunicado-sobre-ataque-informatico-direccion-general-casinos',
      ],
      [
        'Carmelo Portal · Reapertura',
        'https://www.carmeloportal.com/129573-el-casino-de-carmelo-reabrio-sus-puertas-aunque-persisten-fallas-en-el-sistema-informatico',
      ],
      [
        'Carmelo Portal · 20 de diciembre',
        'https://www.carmeloportal.com/130180-cuanto-dejo-de-recaudar-el-casino-de-carmelo-durante-el-ciberataque',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'MEF Dirección General de Casinos Florida Carmelo',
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
    id: 'mpp',
    fecha: '2026-07-31',
    nombre: 'MPP',
    entidad: 'MPP',
    sector: 'Política',
    datos: 'Alteración del sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La portada del Movimiento de Participación Popular mostró mensajes ajenos a la organización. El reporte no informa de una filtración de datos personales.',
    fuentes: [
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Ciencia-y-Tecnologia/-Asi-se-hackea-el-cancer-de-Uruguay--vulneraron-la-pagina-web-oficial-del-MPP-uc970314',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo Movimiento de Participación Popular',
  },
  {
    id: 'clinicas',
    fecha: '2026-07-09',
    nombre: 'Hospital de Clínicas',
    entidad: 'Hospital de Clínicas',
    sector: 'Salud',
    datos: 'Alteración de páginas informativas',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'En julio se alteraron páginas informativas del hospital. El hospital informó que no se accedió a datos personales ni a historias clínicas de pacientes.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/nacionales/hackearon-las-paginas-web-del-hospital-clinicas-el-inisa-y-otras-instituciones-n5401912/amp',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/asi-los-ciberdelincuentes-golpearon-al-estado-uruguayo-2026-y-uno-cayo-n6067570',
      ],
      [
        'El País',
        'https://www.elpais.com.uy/informacion/sociedad/investigan-hackeo-a-la-web-del-hospital-de-clinicas-afirman-que-no-se-accedio-a-informacion-de-los-pacientes',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo web Udelar',
  },
  {
    id: 'inisa',
    fecha: '2026-07-09',
    nombre: 'INISA',
    entidad: 'INISA',
    sector: 'Gobierno',
    datos: 'Alteración del sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Observador informó de un ataque en julio a la web del Instituto Nacional de Inclusión Social Adolescente. No precisó si se accedió a datos personales.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/nacionales/hackearon-las-paginas-web-del-hospital-clinicas-el-inisa-y-otras-instituciones-n5401912/amp',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/asi-los-ciberdelincuentes-golpearon-al-estado-uruguayo-2026-y-uno-cayo-n6067570',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo',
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
    busqueda:
      'biometría huellas dactilares teléfonos correos domicilios nombres apellidos fechas de nacimiento identidad digital',
    fecha: '2026-05-15',
    nombre: 'Antel · TuID',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    icono: 'tuid.png',
    datos: 'Cédulas, datos de contacto y posibles rasgos de huellas',
    riesgo: 'Muy alto',
    guias: ['identidad', 'contacto', 'privacidad'],
    texto:
      'Según la respuesta de Antel a la URCDP publicada por El Observador, se accedió a nombres, cédulas, teléfonos, correos, fechas de nacimiento y domicilios de usuarios de nivel 3. El aviso sobre posibles rasgos de huellas dactilares se refiere a hasta 163 personas registradas entre febrero y octubre de 2020. Esa cifra no es el total de personas afectadas. Antel descartó la exposición de contraseñas y del PIN de firma.',
    fuentes: [
      [
        'Antel · Comunicado sobre TuID',
        'https://antel.com.uy/institucional/sala-de-prensa/comunicados/comunicado-tuid',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/filtracion-tuid-asi-explico-antel-el-regulador-como-hackearon-su-sistema-y-filtraron-datos-usuarios-n6048838/amp',
      ],
    ],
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
      'El Observador verificó la exposición de datos de acceso de empleados de HG, subsidiaria de Antel. La empresa informó que no había detectado afectación a clientes ni socios. El medio vinculó el incidente con el acceso a Tickantel y verificó que se difundieron archivos de la aplicación y plantillas de correos. Antel informó que no identificó información crítica en riesgo en Tickantel.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/empresa-antel-activo-un-monitoreo-reforzado-la-filtracion-12-gb-datos-n6043989',
      ],
      [
        'El Observador · Datos expuestos',
        'https://www.elobservador.com.uy/ciberdelincuentes-filtran-accesos-servidores-una-empresa-antel-n6043757',
      ],
      [
        'El Observador · Tickantel',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/asi-los-ciberdelincuentes-golpearon-al-estado-uruguayo-2026-y-uno-cayo-n6067570',
      ],
    ],
    busqueda: 'Antel usuarios contraseñas Tickantel entradas',
  },
  {
    id: 'cinestrenos',
    fecha: '2026-04-21',
    nombre: 'Montevideo COMM · Cinestrenos',
    entidad: 'Montevideo COMM',
    sector: 'Medios',
    datos: 'Retiro del sitio tras un ataque',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Montevideo COMM confirmó a El Observador que retiró el sitio de información de cine tras un ataque informático. No informó de una exposición de datos personales.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/cultura-y-espectaculos/que-paso-cinestrenos-la-base-datos-que-creo-un-uruguayo-fanatico-del-cine-dejo-estar-online-y-motivo-un-reclamo-n6041395',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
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
    id: 'fvet-2025',
    fecha: '2025-11-04',
    nombre: 'Udelar · Veterinaria',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Restricción de acceso a la red desde el exterior',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La Facultad de Veterinaria limitó temporalmente el uso de su red al territorio uruguayo tras detectar ataques desde el exterior. El aviso no menciona una filtración de datos personales.',
    fuentes: [['Facultad de Veterinaria', 'https://www.fvet.edu.uy/comunicado-ante-ciberataque/']],
    tipo: 'Incidente informático',
    busqueda: 'Universidad de la República FVET',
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
    id: 'guri-2025',
    fecha: '2025-10-03',
    nombre: 'ANEP · GURI',
    entidad: 'ANEP',
    sector: 'Educación',
    datos: 'Suspensión de la plataforma escolar',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La ANEP suspendió el acceso a GURI y anunció el restablecimiento el 8 de octubre. Según fuentes de la ANEP citadas por El País, se hicieron cambios pero no se extrajeron datos. La oferta de registros de 2026 es otro caso.',
    fuentes: [
      ['ANEP · Aviso', 'https://anep.edu.uy/incidente-de-ciberseguridad-que-afecta-plataforma-guri'],
      [
        'ANEP · Restablecimiento',
        'https://www.anep.edu.uy/actualizacion-sobre-incidente-de-ciberseguridad-que-afecto-plataforma-guri',
      ],
      [
        'El País',
        'https://www.elpais.com.uy/informacion/educacion/volvio-a-funcionar-la-plataforma-guri-luego-de-que-anep-detectara-un-incidente-de-ciberseguridad',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'primaria',
  },
  {
    id: 'ceibal-octubre',
    fecha: '2025-10-01',
    nombre: 'Ceibal',
    entidad: 'Ceibal',
    sector: 'Educación',
    datos: 'Suspensión de plataformas educativas',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Ceibal dejó sus plataformas fuera de servicio mientras investigaba un nuevo incidente. El País lo distingue del acceso a perfiles de CREA que se conoció el 30 de setiembre. El aviso no indica si hubo exposición de datos.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/informacion/policiales/plataformas-digitales-de-ceibal-estan-fuera-de-servicio-tras-nuevo-incidente-de-ciberseguridad',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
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
    id: 'colonizacion',
    fecha: '2025-09-17',
    nombre: 'Instituto Nacional de Colonización',
    entidad: 'Instituto Nacional de Colonización',
    sector: 'Gobierno',
    datos: 'Sitio web fuera de servicio',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Un ataque dejó la web del instituto fuera de servicio durante al menos tres semanas. El organismo presentó una denuncia ante Fiscalía. Según fuentes del instituto citadas por Telenoche, el ataque habría afectado solo a la web, sin comprometer los datos almacenados.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/sociedad/sitio-web-colonizacion-sufrio-un-ciberataque-y-esta-caido-hace-tres-semanas-n5389742',
      ],
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Ciencia-y-Tecnologia/Un-hackeo-la-razon-por-la-que-la-web-del-INC-esta-caida-desde-hace-tres-semanas-uc936838',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'INC ciberataque',
  },
  {
    id: 'opp',
    fecha: '2025-08-26',
    nombre: 'OPP',
    entidad: 'OPP',
    sector: 'Gobierno',
    datos: 'Acceso sin autorización a archivos',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La Oficina de Planeamiento y Presupuesto confirmó que alguien accedió sin autorización a varias carpetas con archivos de la institución. La OPP y el CERTuy iniciaron una revisión. El comunicado no detalla qué contenían los archivos.',
    fuentes: [['OPP', 'https://www.opp.gub.uy/es/noticias/comunicado-oficial']],
    tipo: 'Incidente informático',
    busqueda: 'Oficina de Planeamiento y Presupuesto',
  },
  {
    id: 'diario-la-r',
    fecha: '2025-08-06',
    nombre: 'Diario La R',
    entidad: 'Diario La R',
    sector: 'Medios',
    datos: 'Borrado del contenido del sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El diario informó que el ataque del 5 de agosto borró el contenido de su web y la dejó fuera de servicio durante seis horas y 25 minutos. El equipo recuperó las publicaciones. El comunicado no menciona una exposición de datos de suscriptores.',
    fuentes: [
      [
        'Grupo R Multimedio',
        'https://grupormultimedio.com/criminal-ciberataque-borro-al-diario-la-r-durante-6-horas-y-25-minutos-id169364/',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Grupo R Multimedio ciberataque',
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
    id: 'tvciudad',
    fecha: '2025-04-24',
    nombre: 'TV Ciudad',
    entidad: 'TV Ciudad',
    sector: 'Medios',
    datos: 'Imágenes falsas y amenazas en la web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El canal municipal denunció que se alteró su página con imágenes falsas y amenazas. La nota no informa de datos personales filtrados.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/nacionales/hackearon-la-web-tv-ciudad-y-difundieron-imagenes-falsas-orsi-cosse-y-lema-no-vamos-parar-n5383363',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo Montevideo',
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
    id: 'brecha',
    fecha: '2025-04-06',
    nombre: 'Semanario Brecha',
    entidad: 'Semanario Brecha',
    sector: 'Medios',
    datos: 'Alteración del sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Telenoche informó que el sitio del semanario sufrió un ataque el 5 de abril, el mismo día que El País. La nota no informa de datos de lectores expuestos.',
    fuentes: [
      [
        'Telenoche',
        'https://www.telenoche.com.uy/nacionales/nuevo-ciberataque-hackearon-los-sitios-web-del-diario-el-pais-y-del-semanario-brecha-n5382528',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo',
  },
  {
    id: 'pais',
    fecha: '2025-04-05',
    nombre: 'El País',
    entidad: 'El País',
    sector: 'Medios',
    datos: 'Portada y artículos alterados',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El diario informó que restableció su sitio esa madrugada y que no se vio afectada la base de usuarios.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/informacion/policiales/hackearon-el-sitio-web-de-el-pais-durante-la-madrugada-desde-la-manana-se-encuentra-totalmente-operativo',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo web',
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
    id: 'eficiencia',
    fecha: '2025-03-31',
    nombre: 'Eficiencia Energética',
    entidad: 'Eficiencia Energética',
    sector: 'Gobierno',
    datos: 'Alteración del sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Según El País, el ataque ocurrió el 30 de marzo de mañana. No está confirmado que esté relacionado con la caída de otros sitios públicos de esa tarde.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/informacion/policiales/hackeo-masivo-a-sitios-web-del-estado-uruguayo-agesic-investiga-las-circunstancias-de',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo MIEM',
  },
  {
    id: 'gub',
    fecha: '2025-03-31',
    nombre: 'Agesic · Portales del Estado',
    entidad: 'Agesic',
    sector: 'Gobierno',
    datos: 'Interrupción de servicios de gub.uy',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Agesic informó que el 30 de marzo un ataque de denegación de servicio dejó temporalmente inaccesibles los portales de gobierno, identidad digital, firma y Presidencia.',
    fuentes: [
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Noticias/-Ataque-de-denegacion-de-servicio--Agesic-por-caida-de-sitios-gubernamentales-el-domingo-uc919324',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'DDoS caída gub.uy Presidencia',
  },
  {
    id: 'piedras',
    fecha: '2025-03-29',
    nombre: 'Las Piedras Shopping',
    entidad: 'Las Piedras Shopping',
    sector: 'Comercio',
    datos: 'Ataque al sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Según la cobertura de la audiencia judicial, el sitio del centro comercial fue atacado el 21 de diciembre de 2024. No se detalló si hubo exposición de datos.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/un-joven-18-anos-fue-imputado-e-ira-prision-el-hackeo-paginas-estatales-y-de-empresas-privadas-n973187',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo Canelones',
  },
  {
    id: 'msp-web',
    fecha: '2025-03-29',
    nombre: 'MSP',
    entidad: 'MSP',
    sector: 'Salud',
    datos: 'Ataque al sitio del ministerio',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Subrayado informó de un ataque a la página del Ministerio de Salud Pública del 30 de setiembre de 2024. La nota no lo vincula con la publicación de correos de diciembre.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/un-joven-18-anos-fue-imputado-e-ira-prision-el-hackeo-paginas-estatales-y-de-empresas-privadas-n973187',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Ministerio de Salud Pública hackeo web',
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
    datos: 'Alteración del sitio web de DINACIA',
    tipo: 'Incidente informático',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Alguien alteró la página de la Dirección Nacional de Aviación Civil e Infraestructura Aeronáutica y publicó el celular personal y una foto del presidente de la República. La publicación no demuestra que los datos salieran de una base del organismo.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/mides-investiga-filtracion-nombres-y-cedulas-que-fueron-divulgados-la-deep-web-n972388',
      ],
    ],
    icono: 'gobierno.png',
    busqueda: 'hackeo aviación civil',
  },
  {
    id: 'buquebus',
    fecha: '2025-03-19',
    nombre: 'Buquebus Turismo',
    entidad: 'Buquebus Turismo',
    sector: 'Transporte',
    datos: 'Alteración de la portada',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Los responsables del ataque publicaron una imagen de la cédula del presidente. La empresa descartó que hubieran accedido a datos de sus usuarios o a información de la compañía.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/informacion/sociedad/hackearon-sitio-de-buquebus-y-pusieron-datos-de-orsi-no-accedieron-a-datos-de-usuarios-asegura-la-empresa',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo web',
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
    id: 'rocha',
    fecha: '2024-12-26',
    nombre: 'Intendencia de Rocha',
    entidad: 'Intendencia de Rocha',
    sector: 'Gobierno',
    datos: 'Publicación de bases internas',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'En mayo se divulgaron bases internas de la Intendencia. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'correo-2024',
    fecha: '2024-12-26',
    nombre: 'Correo Uruguayo',
    entidad: 'Correo Uruguayo',
    sector: 'Logística',
    datos: 'Divulgación de certificados de acceso',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Se publicaron certificados de acceso y documentación interna del Correo. El medio informó que el problema se corrigió. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'inac',
    fecha: '2024-12-26',
    nombre: 'INAC',
    entidad: 'INAC',
    sector: 'Industria',
    datos: 'Publicación de documentos internos',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'En julio se divulgaron documentos del Instituto Nacional de Carnes con información de frigoríficos y procedimientos internos. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Instituto Nacional de Carnes',
  },
  {
    id: 'inia',
    fecha: '2024-12-26',
    nombre: 'INIA',
    entidad: 'INIA',
    sector: 'Investigación',
    datos: 'Ataque a los sistemas del instituto',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El informe anual menciona un ataque al Instituto Nacional de Investigación Agropecuaria. No indica qué servicios se vieron afectados. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'psico-2024',
    fecha: '2024-12-26',
    nombre: 'Udelar · Psicología',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Divulgación de información de la facultad',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Se difundió información de la Facultad de Psicología. El reporte corresponde a 2024 y es independiente de la resolución de 2019. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Universidad de la República',
  },
  {
    id: 'botiga',
    fecha: '2024-12-26',
    nombre: 'Botiga',
    entidad: 'Botiga',
    sector: 'Comercio',
    datos: 'Ataque con secuestro de archivos',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Según Birmingham Cyber Arms, el ataque de ransomware se resolvió en poco tiempo. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'ransomware',
  },
  {
    id: 'caja-bancaria',
    fecha: '2024-12-26',
    nombre: 'Caja Bancaria',
    entidad: 'Caja Bancaria',
    sector: 'Seguridad social',
    datos: 'Divulgación de información interna',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Observador menciona a la Caja Bancaria entre las 35 organizaciones uruguayas incluidas en una misma divulgación. La nota no especifica si había datos personales.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'ciemsa',
    fecha: '2024-12-26',
    nombre: 'CIEMSA',
    entidad: 'CIEMSA',
    sector: 'Industria',
    datos: 'Filtración de información empresarial',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Observador menciona a CIEMSA entre las 35 organizaciones uruguayas incluidas en una misma divulgación. La nota no especifica si había datos personales.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'cementos',
    fecha: '2024-12-26',
    nombre: 'Cementos del Plata',
    entidad: 'Cementos del Plata',
    sector: 'Industria',
    datos: 'Filtración de información empresarial',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Observador menciona a Cementos del Plata entre las 35 organizaciones uruguayas incluidas en una misma divulgación. La nota no especifica si había datos personales.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'tag',
    fecha: '2024-12-26',
    nombre: 'Tag Trading',
    entidad: 'Tag Trading',
    sector: 'Comercio',
    datos: 'Divulgación de archivos de la empresa',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La publicación de datos de Tag Trading se registró en junio. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'expoinclusion',
    fecha: '2024-12-26',
    nombre: 'ExpoInclusión',
    entidad: 'ExpoInclusión',
    sector: 'Empleo',
    datos: 'Divulgación de información',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El medio informó que se divulgaron datos de ExpoInclusión en junio. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'globaltours',
    fecha: '2024-12-26',
    nombre: 'GlobalTours',
    entidad: 'GlobalTours',
    sector: 'Turismo',
    datos: 'Exposición de información de la agencia',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'En abril se publicaron datos de la empresa de turismo. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'mariategui',
    fecha: '2024-12-26',
    nombre: 'Mariátegui',
    entidad: 'Mariátegui',
    sector: 'Inmobiliarias',
    datos: 'Ataque a la inmobiliaria',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El medio registró un ataque contra la inmobiliaria en los primeros meses de 2024. El recuento de El Observador no especifica si hubo datos personales expuestos.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/ciberataques-uruguay-2024-el-surgimiento-nuevos-grupos-y-modalidades-delictivas-n5976692',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: '',
  },
  {
    id: 'hotel-colon',
    fecha: '2024-12-20',
    nombre: 'Hotel Colón de Piriápolis',
    entidad: 'Hotel Colón de Piriápolis',
    sector: 'Turismo',
    datos: 'Acceso no autorizado al WhatsApp de reservas',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Terceros tomaron el control de la cuenta de WhatsApp que el hotel usaba para gestionar reservas. El hotel recuperó el acceso el 21 de diciembre. Las fuentes no confirman una filtración de datos de huéspedes.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/delincuentes-hackearon-whatsapp-del-hotel-colon-piriapolis-que-era-utilizado-reservas-n965086',
      ],
      [
        'El País',
        'https://www.elpais.com.uy/informacion/policiales/hotel-de-piriapolis-recupero-su-cuenta-de-whatsapp-luego-de-un-hackeo-con-estafa-a-sus-clientes',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Maldonado hackeo',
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
    id: 'tpcg',
    fecha: '2024-11-01',
    nombre: 'TPCG Financial Services',
    entidad: 'TPCG Financial Services',
    sector: 'Servicios financieros',
    datos: 'Caída de los sistemas del agente de valores',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'TPCG informó al Banco Central que el ciberataque del 18 de enero de 2024 dejó sus sistemas fuera de servicio y le impidió operar con normalidad. La resolución no informa de una filtración de datos personales.',
    fuentes: [
      [
        'BCU · Resolución 504/2024 (PDF)',
        'https://www.bcu.gub.uy/Servicios-Financieros-SSF/Resoluciones_SSF/RR-SSF-2024-504.pdf',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'ciberataque',
  },
  {
    id: 'casmu-sueldos',
    fecha: '2024-08-22',
    nombre: 'CASMU · Sueldos',
    entidad: 'CASMU',
    sector: 'Salud',
    datos: 'Nombres y salarios de funcionarios',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'El CASMU y trabajadores denunciaron que en julio de 2024 circularon por WhatsApp planillas con nombres y salarios del personal. En setiembre de 2025 se informó que Fiscalía archivó la causa contra la persona denunciada porque los datos ya circulaban antes del reenvío.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/informacion/judiciales/denuncian-al-vice-del-smu-rodrigo-perna-de-filtrar-en-whatsapp-nombres-y-sueldos-de-funcionarios-del-casmu',
      ],
      [
        'Grupo R Multimedio · Archivo de la causa',
        'https://grupormultimedio.com/la-fiscalia-fallo-archivar-el-caso-contra-el-dr-rodrigo-perna-vicepresidente-del-smu-id172164/',
      ],
    ],
    busqueda: 'datos financieros pagos empleados WhatsApp',
  },
  {
    id: 'pn',
    fecha: '2024-08-05',
    nombre: 'Partido Nacional',
    entidad: 'Partido Nacional',
    sector: 'Política',
    datos: 'Amenazas en el sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Se alteró la portada y se publicaron amenazas a una senadora. En setiembre y noviembre se informaron nuevos ataques al sitio. No se acreditó el acceso a conversaciones privadas.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/hackearon-sitio-web-del-partido-nacional-y-amenazaron-graciela-bianchi-nuestro-silencio-tiene-precio-n953547',
      ],
      [
        'Montevideo Portal',
        'https://www.montevideo.com.uy/Noticias/-Nos-uso-como-juguete-y-nos-descarto--hackearon-otra-vez-la-web-del-Partido-Nacional-uc901290',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/ciencia-y-tecnologia/hackers-atacaron-tercera-vez-la-web-del-partido-nacional-y-publicaron-una-nueva-amenaza-n5971339',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo',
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
    id: 'sippau',
    fecha: '2024-06-10',
    nombre: 'Fiscalía · SIPPAU',
    entidad: 'Fiscalía General de la Nación',
    sector: 'Gobierno',
    datos: 'Divulgación de una captura de un expediente penal',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'Un programa de televisión difundió una captura de un expediente penal. Fiscalía identificó la cuenta que se usó indebidamente para consultarlo y en mayo de 2025 resolvió abrir un sumario. El titular de la cuenta denunció que alguien había usado su contraseña. Esa explicación no se confirmó.',
    fuentes: [
      [
        'Telemundo',
        'https://www.teledoce.com/telemundo/nacionales/raul-iglesias-denuncio-que-le-hackearon-su-contrasena-del-sistema-de-fiscalia-tras-constatar-busqueda-sobre-hijo-de-la-fiscal-del-caso-penades/',
      ],
      [
        'Búsqueda · Sumario',
        'https://www.busqueda.com.uy/informacion/fiscalia-resuelve-iniciar-un-sumario-al-fiscal-raul-iglesias-la-filtracion-un-documento-santo-y-sena-n5399836',
      ],
    ],
    busqueda: 'Sistema de Información del Proceso Penal Acusatorio de Uruguay',
  },
  {
    id: 'concursa',
    fecha: '2024-06-07',
    nombre: 'ONSC · Uruguay Concursa',
    entidad: 'ONSC',
    sector: 'Empleo',
    datos: 'Alteración de llamados externos',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La Oficina Nacional del Servicio Civil detectó cambios sin autorización en llamados externos. Descartó que se vieran afectados los datos personales o los concursos en curso.',
    fuentes: [
      [
        'Oficina Nacional del Servicio Civil',
        'https://www.gub.uy/oficina-nacional-servicio-civil/comunicacion/noticias/comunicado-0',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo web',
  },
  {
    id: 'erikson',
    fecha: '2024-05-15',
    nombre: 'Liceo Erik Erikson',
    entidad: 'Liceo Erik Erikson',
    sector: 'Educación',
    datos: 'Carnés estudiantiles y oferta de expedientes',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'El Observador informó que se publicaron carnés de estudiantes del liceo. También se ofrecieron a la venta unos 300 archivos académicos de menores de edad. No se confirmó cuántos alumnos quedaron expuestos.',
    fuentes: [
      [
        'Infobae',
        'https://www.infobae.com/america/america-latina/2024/05/15/advierten-en-uruguay-por-el-crecimiento-de-las-extorsiones-de-datos-tras-hackeos-un-colegio-fue-afectado/',
      ],
      [
        'El Observador',
        'https://www.elobservador.com.uy/advierten-el-crecimiento-uruguay-data-extortion-afecto-un-liceo-privado-montevideo-n5939084',
      ],
      [
        'El Observador · Publicación de carnés',
        'https://www.elobservador.com.uy/tras-el-cierre-del-fbi-hackers-reabren-otro-foro-que-contiene-filtraciones-empresas-uruguayas-n5942722',
      ],
    ],
    busqueda: 'menores expedientes',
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
    id: 'schandy',
    fecha: '2023-12-22',
    nombre: 'Schandy',
    entidad: 'Schandy',
    sector: 'Logística',
    datos: 'Cifrado y divulgación de información interna',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Según El Observador, en febrero de 2023 se cifró y divulgó información confidencial de la empresa portuaria. La nota no detalla si incluía datos personales.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/hackeos-en-uruguay-en-2023-asi-fueron-las-filtraciones-que-desnudaron-fallas-de-ciberseguridad-202312211540',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'ransomware',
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
    id: 'smi',
    fecha: '2023-11-23',
    nombre: 'SMI',
    entidad: 'SMI',
    sector: 'Salud',
    datos: 'Ataque con pedido de rescate',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Servicio Médico Integral denunció el 15 de noviembre un ataque del día 9. Según El País, se pidió un rescate. La nota no confirma que se expusieran datos de pacientes.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/informacion/policiales/hackearon-el-sistema-informatico-de-la-mutualista-smi-y-trabajan-la-policia-y-agesic',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Servicio Médico Integral ransomware',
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
    id: 'sgsp-penades',
    fecha: '2023-10-12',
    nombre: 'Interior · Caso Penadés',
    entidad: 'Ministerio del Interior',
    sector: 'Gobierno',
    datos: 'Acceso indebido a datos de una persona con identidad reservada',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'Dos policías consultaron registros del Ministerio del Interior para fines ajenos a su función. Según Búsqueda, accedieron a datos de una persona que había presentado una denuncia con identidad reservada. Una auditoría identificó las cuentas usadas y la Justicia condenó a ambos policías.',
    fuentes: [
      [
        'Búsqueda · Consultas al sistema policial',
        'https://www.busqueda.com.uy/secciones/caso-penades-expone-el-abuso-policial-sobre-el-sistema-de-datos-madre-en-seguridad-uc58618',
      ],
      [
        'Búsqueda · Condenas',
        'https://www.busqueda.com.uy/Secciones/A-la-espera-del-juicio-condenas-asociadas-a-su-caso-comprometen-la-defensa-de-Penades-uc59820',
      ],
    ],
    busqueda: 'SGSP Sistema de Gestión de Seguridad Pública',
  },
  {
    id: 'aireuropa',
    fecha: '2023-10-11',
    nombre: 'Air Europa',
    entidad: 'Air Europa',
    sector: 'Transporte',
    datos: 'Posible exposición de datos de tarjetas',
    riesgo: 'Alto',
    guias: ['banco'],
    texto:
      'La aerolínea avisó a clientes uruguayos sobre el posible acceso al número, vencimiento y código de seguridad de tarjetas usadas en su web para comprar pasajes o equipaje. El aviso no indica la cantidad de clientes afectados en Uruguay.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/el-mensaje-que-recibieron-los-uruguayos-afectados-por-el-ciberataque-de-a-europa-20231011125837',
      ],
    ],
    pendiente: true,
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
    id: 'runtuna',
    fecha: '2022-08-30',
    nombre: 'Runtuna',
    entidad: 'Runtuna',
    sector: 'Inmobiliarias',
    datos: 'Cifrado de archivos contables y daños a respaldos',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Runtuna informó al Banco Central que el 15 de agosto un troyano cifró archivos del servidor de administración y contabilidad. También afectó parte de los respaldos. La empresa pidió una prórroga para presentar sus estados contables. La resolución no menciona una filtración.',
    fuentes: [
      [
        'BCU · Resolución 554/2022 (PDF)',
        'https://www.bcu.gub.uy/Servicios-Financieros-SSF/Resoluciones_SSF/RR-SSF-2022-554.pdf',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'troyano ciberataque',
  },
  {
    id: 'migraciones-argentina',
    fecha: '2022-04-10',
    nombre: 'Migraciones de Argentina',
    entidad: 'Migraciones de Argentina',
    sector: 'Gobierno',
    datos: 'Registros de ingreso de uruguayos no disponibles',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El intendente de Río Negro informó que, según Migraciones de Argentina, un ataque había dejado sin acceso a registros de ingresos anteriores de uruguayos. Esto y la falta de personal demoraron los cruces por el puente San Martín en Fray Bentos. No se precisó cuándo ocurrió el ataque ni se informó de una filtración.',
    fuentes: [
      [
        'R2820',
        'https://www.r2820.com/noticias/2022/04/10/58804-el-intendente-de-rio-negro-hablo-de-un-hackeo-y-justifico-las-demoras-en-la-frontera',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Fray Bentos puente San Martín Río Negro',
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
    id: 'ute-contrato',
    fecha: '2021-10-27',
    nombre: 'UTE · Contrato',
    entidad: 'UTE',
    sector: 'Servicios públicos',
    datos: 'Contrato enviado a otra clienta',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'UTE reconoció que envió por correo electrónico un contrato con datos personales a otra clienta del mismo nombre. La destinataria avisó a la titular y le reenvió el documento. La resolución no detalla qué datos contenía.',
    fuentes: [
      [
        'URCDP · Resolución 44/021',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-44021',
      ],
    ],
    sancion: 'Observación',
    medida:
      'Evaluar el impacto sobre los datos personales y designar un delegado de protección de datos',
  },
  {
    id: 'pandora',
    fecha: '2021-10-08',
    nombre: 'Pandora Papers',
    entidad: null,
    sector: 'Servicios financieros',
    datos: 'Beneficiarios de sociedades en el exterior',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'Búsqueda identificó a 485 beneficiarios finales uruguayos de sociedades activas o disueltas en los documentos filtrados de varios proveedores. Figurar en los archivos no implica una actividad ilícita.',
    fuentes: [
      [
        'Búsqueda',
        'https://www.busqueda.com.uy/secciones/la-secretaria-antilavado-abre-una-investigacion-por-los-pandora-papers-uc49687',
      ],
    ],
    busqueda: 'datos financieros offshore',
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
    id: 'pedeciba',
    fecha: '2021-06-09',
    nombre: 'PEDECIBA',
    entidad: 'PEDECIBA',
    sector: 'Educación',
    datos: 'Ataque al servidor del sitio web',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La Comisión Directiva del Programa de Desarrollo de las Ciencias Básicas informó de un ataque al servidor del sitio. En 2023 registró el reemplazo de una base de datos dañada por un ataque. Las actas no aclaran si se trata del mismo hecho ni mencionan una filtración de datos personales.',
    fuentes: [
      [
        'PEDECIBA · Acta de junio de 2021 (PDF)',
        'https://www.pedeciba.edu.uy/uploads/acta/CEN_DIR_ORD_20210609_003769.pdf#page=5',
      ],
      [
        'PEDECIBA · Acta de marzo de 2023 (PDF)',
        'https://www.pedeciba.edu.uy/uploads/acta/CEN_DIR_ORD_20230329_004509.pdf#page=5',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Programa de Desarrollo de las Ciencias Básicas',
  },
  {
    id: 'ancel',
    fecha: '2021-04-26',
    nombre: 'Antel · Ancel Útil',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    datos: 'Posible acceso a datos de usuarios',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'El País informó que Antel deshabilitó el servicio tras una demostración que advertía de un posible acceso a información personal. Se desconoce si otras personas consultaron esos datos.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/vida-actual/encontraron-una-falla-de-seguridad-en-otro-servicio-de-antel-cuales-son-los-riesgos',
      ],
    ],
    pendiente: true,
  },
  {
    id: 'encuentra',
    fecha: '2021-04-23',
    nombre: 'Antel · Encuentra',
    entidad: 'Antel',
    sector: 'Telecomunicaciones',
    datos: 'Ingreso irregular al servicio de localización',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Antel suspendió temporalmente el acceso web a Encuentra y notificó el incidente a la URCDP. La consulta por SMS siguió disponible. El aviso no precisa si se extrajeron datos.',
    fuentes: [
      [
        'Antel',
        'https://antel.com.uy/institucional/sala-de-prensa/comunicados/antel-informa-suspension-temporal-del-acceso-web-al-servicio-encuentra',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'ubicación',
  },
  {
    id: 'facebook',
    fecha: '2021-04-07',
    nombre: 'Facebook',
    entidad: 'Facebook',
    sector: 'Tecnología',
    datos: 'Teléfonos y datos de perfiles',
    riesgo: 'Medio',
    guias: ['contacto', 'privacidad'],
    texto:
      'El Observador informó que la difusión internacional de datos recopilados de perfiles de Facebook alcanzó 1.509.314 registros de Uruguay. ESET identificó números de teléfono y otros datos de perfil. Los campos varían según el registro.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/que-es-el-scraping-el-metodo-que-utilizaron-los-hackers-para-filtrar-datos-de-facebook-202147151733',
      ],
      [
        'ESET · WeLiveSecurity',
        'https://www.welivesecurity.com/la-es/2021/04/05/datos-personales-533-millones-usuarios-facebook-filtrados-gratis/',
      ],
    ],
    busqueda: 'redes sociales Meta nombres',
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
    id: 'armada',
    fecha: '2021-01-15',
    nombre: 'Armada Nacional',
    entidad: 'Armada Nacional',
    sector: 'Gobierno',
    datos: 'Planillas y un carné de salud',
    riesgo: 'Alto',
    guias: ['privacidad', 'identidad'],
    texto:
      'Defensa informó de un ataque que cifró archivos. El 20 de enero el ministro detalló que se llevaron planillas y una copia del carné de salud de un funcionario. No precisó si figuraban diagnósticos.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/defensa-informa-que-detecto-un-ciberataque-computadoras-la-armada-nacional-n708971',
      ],
      [
        'Subrayado · Declaraciones del ministro',
        'https://www.subrayado.com.uy/hacker-ruso-robo-planillas-y-un-carne-la-armada-pidio-us-500000-devolverlos-n710391',
      ],
      [
        'Búsqueda',
        'https://www.busqueda.com.uy/Secciones/Aun-sin-Internet-por-el-hackeo-sufrido-en-enero-la-Armada-disena-un-protocolo-basico-para-el-uso-de-sus-computadoras-uc46840',
      ],
    ],
    busqueda: 'ransomware defensa',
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
    id: 'uber',
    fecha: '2020-12-08',
    nombre: 'Uber',
    entidad: 'Uber',
    sector: 'Transporte',
    datos: 'Posible acceso a datos de otra persona en la aplicación',
    riesgo: 'Sin evaluar',
    guias: ['privacidad'],
    texto:
      'Una persona denunció ante la URCDP que al entrar en la aplicación de Uber vio información personal ajena. La resolución no confirma el acceso ni especifica qué datos se mostraron.',
    fuentes: [
      [
        'URCDP · Resolución 60/020',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-60020',
      ],
    ],
    pendiente: true,
    medida: 'Registrar las bases de datos y ajustar los procedimientos internos',
  },
  {
    id: 'crea-2020',
    fecha: '2020-06-06',
    nombre: 'Ceibal · CREA',
    entidad: 'Ceibal',
    sector: 'Educación',
    datos: 'Acceso no autorizado a cuentas docentes',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Ceibal confirmó que terceros usaron cuentas docentes para publicar contenido en CREA sin autorización. Descartó una intrusión en el sistema central.',
    fuentes: [
      [
        'El País',
        'https://www.elpais.com.uy/que-pasa/hackers-atacan-el-ceibal-usurpan-identidad-de-profesores-y-suben-pornografia',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'cuentas docentes hackeo',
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
    id: 'biblioteca',
    fecha: '2020-02-26',
    nombre: 'Udelar · Biblioteca',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Nombres, domicilios, celulares y correos',
    riesgo: 'Medio',
    guias: ['contacto', 'privacidad'],
    texto:
      'Dos estudiantes comprobaron que podían consultar datos de otros usuarios de la biblioteca. La Universidad de la República retiró el sitio tras el aviso. No se informó de una copia masiva.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/quienes-son-los-estudiantes-de-ingenieria-que-encuentran-fallas-en-sitios-del-estado-2020212154444',
      ],
      [
        'El Observador · Seguimiento',
        'https://www.elobservador.com.uy/nota/los-casos-en-los-que-se-filtraron-bases-de-datos-uruguayas-por-fallos-informaticos-20214916450',
      ],
    ],
    busqueda: 'Universidad de la República estudiantes exestudiantes',
  },
  {
    id: 'cancilleria',
    fecha: '2020-02-26',
    nombre: 'Cancillería',
    entidad: 'Cancillería',
    sector: 'Gobierno',
    datos: 'Nombres, cédulas y usuarios',
    riesgo: 'Alto',
    guias: ['identidad', 'privacidad'],
    texto:
      'El Observador informó que era posible consultar datos de personas vinculadas a organizaciones de la sociedad civil en el Sistema de Diálogo y Consulta del Ministerio de Relaciones Exteriores.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/quienes-son-los-estudiantes-de-ingenieria-que-encuentran-fallas-en-sitios-del-estado-2020212154444',
      ],
    ],
    busqueda: 'Ministerio de Relaciones Exteriores MRREE',
  },
  {
    id: 'utu',
    fecha: '2020-02-26',
    nombre: 'UTU',
    entidad: 'UTU',
    sector: 'Educación',
    datos: 'Modificación de la web institucional',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El Observador recogió el antecedente de una modificación no autorizada del sitio de UTU en 2015. La nota no refiere una filtración de datos de estudiantes.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/quienes-son-los-estudiantes-de-ingenieria-que-encuentran-fallas-en-sitios-del-estado-2020212154444',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo',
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
    id: 'wannacry',
    fecha: '2017-05-18',
    nombre: 'WannaCry en Uruguay',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Denuncias por secuestro de archivos',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Agesic informó que el CERTuy recibió menos de cinco denuncias de bajo impacto vinculadas a WannaCry. No identificó a las organizaciones. Se registra la campaña una sola vez.',
    fuentes: [
      [
        'Presidencia',
        'https://www.gub.uy/presidencia/comunicacion/noticias/centro-respuesta-incidentes-seguridad-informatica-recibio-menos-cinco',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'ransomware cifrado malware',
  },
  {
    id: 'inversores-2017',
    fecha: '2017-04-18',
    nombre: 'Correo a inversores',
    entidad: null,
    sector: 'Servicios financieros',
    datos: 'Direcciones de correo de inversores',
    riesgo: 'Bajo',
    guias: ['contacto'],
    texto:
      'Una entidad dejó visibles las direcciones de los destinatarios de un correo sobre una demora en el pago de intereses. Según la denuncia, la lista incluía a 498 inversores. La entidad reconoció el error. La URCDP constató que incumplió su deber de seguridad y reserva.',
    fuentes: [
      [
        'URCDP · Informe 70/017 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20Resoluciones%20dict%C3%A1menes%20e%20informes%202017.pdf#page=78',
      ],
      [
        'URCDP · Resolución 84/017',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-84017',
      ],
    ],
    busqueda: 'obligaciones negociables',
    medida: 'Ajustar los procedimientos para proteger los datos de los destinatarios',
  },
  {
    id: 'carrera-2017',
    fecha: '2017-02-22',
    nombre: 'Inscripciones a carreras',
    entidad: null,
    sector: 'Deporte',
    datos: 'Nombres, datos de contacto y fechas de nacimiento',
    riesgo: 'Medio',
    guias: ['contacto', 'privacidad'],
    texto:
      'El sitio de una empresa de inscripciones deportivas permitía consultar datos de otros participantes, entre ellos domicilio, teléfono, correo, emergencia móvil y sociedad médica. Quien denunció la exposición reunió una base con esos datos. La URCDP le pidió que la borrara y sancionó a la empresa.',
    fuentes: [
      [
        'URCDP · Resolución 38/017',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-38017',
      ],
    ],
    busqueda: 'teléfono correo domicilio sexo emergencia móvil sociedad médica',
    sancion: 'Apercibimiento',
    medida: 'Registrar las bases de datos y publicar una política de privacidad',
  },
  {
    id: 'promociones-2017',
    fecha: '2017-02-22',
    nombre: 'Correos promocionales',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Direcciones de correo de los destinatarios',
    riesgo: 'Bajo',
    guias: ['contacto'],
    texto:
      'Una empresa reconoció que envió dos correos promocionales con las direcciones de todos los destinatarios a la vista. La URCDP determinó que el permiso para recibir promociones no autorizaba a compartir esas direcciones.',
    fuentes: [
      [
        'URCDP · Resolución 40/017',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-40017',
      ],
    ],
    sancion: 'Observación',
    medida: 'Registrar las bases de datos',
  },
  {
    id: 'cancilleria-2016',
    fecha: '2016-11-13',
    nombre: 'Cancillería',
    entidad: 'Cancillería',
    sector: 'Gobierno',
    datos: 'Alteración del portal de Cancillería',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'Según El País, en marzo de 2016 alguien reemplazó por unos instantes el contenido del sitio del Ministerio de Relaciones Exteriores por un mensaje político. La nota no menciona una exposición de datos personales.',
    fuentes: [['El País', 'https://www.elpais.com.uy/que-pasa/el-estado-cayo-en-la-red']],
    tipo: 'Incidente informático',
    busqueda: 'Ministerio de Relaciones Exteriores',
  },
  {
    id: 'panama',
    fecha: '2016-04-07',
    nombre: 'Mossack Fonseca · Panama Papers',
    entidad: 'Mossack Fonseca',
    sector: 'Servicios jurídicos',
    datos: 'Datos de clientes y sociedades en el exterior',
    riesgo: 'Alto',
    guias: ['privacidad'],
    texto:
      'Los documentos filtrados del estudio panameño identificaban a clientes vinculados a Uruguay y sus sociedades. La presencia de una persona en los archivos no demuestra que haya cometido un ilícito.',
    fuentes: [
      [
        'Búsqueda',
        'https://www.busqueda.com.uy/Secciones/Documentos-internos-de-la-firma-panamena-Mossack-Fonseca-muestran-a-Uruguay-como-un-socio-clave-en-el-mundo-de-las-companias-offshore-uc24784',
      ],
    ],
    busqueda: 'datos financieros offshore',
  },
  {
    id: 'swiss',
    fecha: '2015-02-09',
    nombre: 'HSBC Suiza · Swiss Leaks',
    entidad: 'HSBC Suiza',
    sector: 'Banca',
    datos: 'Cuentas bancarias vinculadas a Uruguay',
    riesgo: 'Alto',
    guias: ['banco', 'privacidad'],
    texto:
      'Según los datos del Consorcio Internacional de Periodistas de Investigación publicados por El Observador, los documentos de la filial suiza vinculaban a Uruguay con 810 cuentas de 788 clientes. El vínculo no implica nacionalidad uruguaya ni una actividad ilícita.',
    fuentes: [
      [
        'El Observador',
        'https://www.elobservador.com.uy/nota/uruguay-y-las-filtraciones-del-hsbc-ocupa-el-lugar-26-entre-34-paises-con-mas-dinero-en-suiza-20152911470',
      ],
    ],
  },
  {
    id: 'concurso-2014',
    fecha: '2014-04-30',
    nombre: 'Resultados de un concurso',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Correos de postulantes no seleccionados',
    riesgo: 'Bajo',
    guias: ['contacto'],
    texto:
      'Al comunicar el resultado de un concurso, la organización dejó a la vista las direcciones de correo de quienes no habían quedado seleccionados. La entidad reconoció el error. La resolución no identifica a la organización ni indica cuántas direcciones quedaron expuestas.',
    fuentes: [
      [
        'URCDP · Resolución 66/014',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-66014',
      ],
    ],
    sancion: 'Observación',
  },
  {
    id: 'carrera-deporte',
    fecha: '2013-10-24',
    nombre: 'Dirección Nacional de Deporte',
    entidad: 'Dirección Nacional de Deporte',
    sector: 'Deporte',
    datos: 'Celulares, correos y sociedades médicas',
    riesgo: 'Medio',
    guias: ['contacto', 'privacidad'],
    texto:
      'El formulario de una carrera permitía consultar nombres, fechas de nacimiento, celulares, correos y prestadores de salud de otros participantes. La Dirección Nacional de Deporte informó que corrigió el formulario. La declaración de salud era obligatoria para inscribirse, pero no se mostraba en la consulta.',
    fuentes: [
      [
        'URCDP · Informe 222/013 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20resoluciones%2C%20dict%C3%A1menes%20e%20informes%20-%202014.pdf#page=69',
      ],
      [
        'URCDP · Resolución 28/014',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/institucional/normativa/resolucion-n-28014',
      ],
    ],
    busqueda: 'DND inscripción carrera Ministerio de Turismo y Deporte nombres fechas de nacimiento mutualista',
    medida: 'Adecuar las inscripciones en línea y registrar las bases de datos en 30 días',
  },
  {
    id: 'fing-hdi',
    fecha: '2013-06-07',
    nombre: 'Udelar · Ingeniería',
    entidad: 'Udelar',
    sector: 'Educación',
    datos: 'Nombres, cédulas y resultados de la prueba de ingreso',
    riesgo: 'Alto',
    guias: ['identidad', 'privacidad'],
    texto:
      'La Facultad de Ingeniería publicó en su web los resultados y puntajes de la Herramienta Diagnóstica al Ingreso junto al nombre y la cédula de cada estudiante. La URCDP consideró excesivo que cualquiera pudiera consultarlos y recomendó limitar el acceso a los interesados.',
    fuentes: [
      [
        'URCDP · Informe 124/013 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20resoluciones%2C%20dict%C3%A1menes%20e%20informes%20-%202013.pdf#page=108',
      ],
    ],
    busqueda:
      'Universidad de la República FING HDI puntajes estudiantes Herramienta Diagnóstica al Ingreso',
  },
  {
    id: 'mtss-2012',
    fecha: '2012-07-23',
    nombre: 'MTSS',
    entidad: 'MTSS',
    sector: 'Empleo',
    datos: 'Video y mensajes en la portada',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El ministro ordenó retirar temporalmente el sitio tras la publicación de un video y mensajes ajenos al Ministerio de Trabajo.',
    fuentes: [
      [
        'Subrayado',
        'https://www.subrayado.com.uy/ataque-cibernetico-la-pagina-del-ministerio-trabajo-n14701',
      ],
    ],
    tipo: 'Incidente informático',
    busqueda: 'Ministerio de Trabajo hackeo web',
  },
  {
    id: 'mtss-2011',
    fecha: '2011-12-03',
    nombre: 'MTSS',
    entidad: 'MTSS',
    sector: 'Empleo',
    datos: 'Mensaje ajeno en la portada',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'La República documentó la aparición repetida de un mensaje ajeno al Ministerio de Trabajo en su sitio. No informó de una filtración.',
    fuentes: [['La República', 'https://www.lr21.com.uy/politica/481730-mtss-hackeado']],
    tipo: 'Incidente informático',
    busqueda: 'Ministerio de Trabajo hackeo web',
  },
  {
    id: 'ute-facturas',
    fecha: '2011-07-13',
    nombre: 'UTE · Facturas',
    entidad: 'UTE',
    sector: 'Servicios públicos',
    datos: 'Nombres, direcciones, consumos e importes de facturas',
    riesgo: 'Alto',
    guias: ['contacto', 'privacidad'],
    texto:
      'El sitio de UTE permitía consultar facturas ajenas con el nombre del titular, la dirección del suministro, los consumos y los importes. UTE deshabilitó esa forma de consulta el 4 de mayo de 2011. La URCDP verificó el cambio y archivó la denuncia sin sanción.',
    fuentes: [
      [
        'URCDP · Informe 6255/011 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20resoluciones%2C%20dict%C3%A1menes%20e%20informes%20-%202011.pdf#page=170',
      ],
      [
        'URCDP · Resolución 1322/011 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20resoluciones%2C%20dict%C3%A1menes%20e%20informes%20-%202011.pdf#page=34',
      ],
    ],
    busqueda: 'electricidad domicilio',
  },
  {
    id: 'ose-facturas',
    fecha: '2011-06-03',
    nombre: 'OSE · Facturas',
    entidad: 'OSE',
    sector: 'Servicios públicos',
    datos: 'Nombres, domicilios, consumos y deudas',
    riesgo: 'Alto',
    guias: ['contacto', 'privacidad'],
    texto:
      'A pedido de OSE, la URCDP revisó el servicio de consulta de facturas. Advirtió que terceros podían ver el nombre del titular, su domicilio, la tarifa, el consumo, el importe y las deudas. El dictamen no indica si alguien llegó a consultar facturas ajenas.',
    fuentes: [
      [
        'URCDP · Informe 5934/011 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20resoluciones%2C%20dict%C3%A1menes%20e%20informes%20-%202011.pdf#page=149',
      ],
      [
        'URCDP · Dictamen 13/011 (PDF)',
        'https://www.gub.uy/unidad-reguladora-control-datos-personales/sites/unidad-reguladora-control-datos-personales/files/documentos/publicaciones/Recopilaci%C3%B3n%20de%20resoluciones%2C%20dict%C3%A1menes%20e%20informes%20-%202011.pdf#page=73',
      ],
    ],
    busqueda: 'Obras Sanitarias del Estado agua tarifas importes',
  },
  {
    id: 'interior',
    fecha: '2010-06-22',
    nombre: 'Ministerio del Interior',
    entidad: 'Ministerio del Interior',
    sector: 'Gobierno',
    datos: 'Ataque a la web institucional',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El País informó que el sitio del ministerio sufrió un ataque el 25 de abril de 2010. No documentó exposición de datos personales.',
    fuentes: [
      ['El País', 'https://www.elpais.com.uy/informacion/mejoraran-la-seguridad-informatica-del-estado'],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo',
  },
  {
    id: 'turismo',
    fecha: '2010-06-22',
    nombre: 'Ministerio de Turismo',
    entidad: 'Ministerio de Turismo',
    sector: 'Gobierno',
    datos: 'Ataques al portal de turismo',
    riesgo: 'Sin evaluar',
    guias: ['servicio'],
    texto:
      'El País registró ataques en octubre de 2009 y marzo de 2010. En el primero se modificó la portada con un mensaje y un video y se retiró el portal.',
    fuentes: [
      ['El País', 'https://www.elpais.com.uy/informacion/mejoraran-la-seguridad-informatica-del-estado'],
    ],
    tipo: 'Incidente informático',
    busqueda: 'hackeo web',
  },
  {
    id: 'correos-2008',
    fecha: '2010-06-22',
    nombre: 'Cuentas de correo de Uruguay',
    entidad: null,
    sector: 'Sin identificar',
    datos: 'Contraseñas de 50 cuentas de correo',
    riesgo: 'Alto',
    guias: ['clave'],
    texto:
      'Según el recuento de El País, en 2008 un tercero obtuvo contraseñas de 50 cuentas de políticos e instituciones uruguayas. La cifra corresponde a cuentas y no a personas.',
    fuentes: [
      ['El País', 'https://www.elpais.com.uy/informacion/mejoraran-la-seguridad-informatica-del-estado'],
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
