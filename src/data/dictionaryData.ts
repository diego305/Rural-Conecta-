export interface ModelMeta {
  title: string;
  subtitle: string;
  region: string;
  modelName: string;
  csvSource: string;
  observedDate: string;
  cutoffDate: string;
  powerBiUrl: string;
  powerBiTitle: string;
  pdfDictionaryPath: string;
}

export const MODEL_META: ModelMeta = {
  title: 'Rural Conecta',
  subtitle: 'Tablero de gestión y diccionario técnico del modelo semántico',
  region: 'La Rioja',
  modelName: 'analista_conectarural_nuevo',
  csvSource: 'ruralconecta_solicitudes_completas_20260810.csv',
  observedDate: '05/12/2026',
  cutoffDate: '10/08/2026',
  powerBiUrl:
    'https://app.powerbi.com/view?r=eyJrIjoiNWUxMGY2YmUtZWY5YS00MjY3LWE3ZDYtMjJjNDFjYjIxZjU3IiwidCI6Ijc0N2ViZmY1LTAwZGUtNDNmMS05NWFiLTMyZjgwNzdkOGVmNyJ9',
  powerBiTitle: 'analista_conectarural_nuevo',
  pdfDictionaryPath:
    '/assets/aistudio/Diccionario_de_datos_analista_conectarural_nuevo_0c023761.pdf',
};

export interface DomainItem {
  label: string;
  value: number;
  pct: number;
  note?: string;
}

export const DOMAIN_BREAKDOWNS: Record<
  'estados' | 'prioridad' | 'zonas' | 'categorias',
  { title: string; subtitle: string; items: DomainItem[] }
> = {
  estados: {
    title: 'Estado',
    subtitle: '4 valores distintos (500 filas)',
    items: [
      { label: 'RESUELTO', value: 310, pct: 62.0 },
      { label: 'EN PROCESO', value: 100, pct: 20.0 },
      { label: 'EN REVISION', value: 50, pct: 10.0 },
      { label: 'PENDIENTE', value: 40, pct: 8.0 },
    ],
  },
  prioridad: {
    title: 'Prioridad y Tipo (urgencia)',
    subtitle: '242 prioridad ALTA vs. 303 Tipo = SÍ',
    items: [
      { label: 'prioridad: ALTA', value: 242, pct: 48.4 },
      { label: 'prioridad: BAJA', value: 132, pct: 26.4 },
      { label: 'prioridad: MEDIA', value: 126, pct: 25.2 },
      { label: 'Tipo (es_urgente): SÍ', value: 303, pct: 60.6 },
      { label: 'Tipo (es_urgente): NO', value: 197, pct: 39.4 },
    ],
  },
  zonas: {
    title: 'Zona y Paraje',
    subtitle: '3 zonas con parajes genéricos',
    items: [
      { label: 'Centro (Paraje Centro)', value: 177, pct: 35.4 },
      { label: 'Norte (Paraje Norte)', value: 162, pct: 32.4 },
      { label: 'Sur (Paraje Sur)', value: 161, pct: 32.2 },
    ],
  },
  categorias: {
    title: 'Categoría temática',
    subtitle: '8 categorías · 35 subcategorías',
    items: [
      { label: 'Medio Ambiente y Recurso Forestal', value: 81, pct: 16.2 },
      { label: 'Convivencia y Mediación Rural', value: 70, pct: 14.0 },
      { label: 'Infraestructura Comunitaria Rural', value: 65, pct: 13.0 },
      { label: 'Electrificación y Alumbrado Rural', value: 63, pct: 12.6 },
      { label: 'Residuos y Limpieza Rural', value: 63, pct: 12.6 },
      { label: 'Agua Potable Rural y Riego', value: 55, pct: 11.0 },
      { label: 'Zoonosis y Control de Plagas Rurales', value: 55, pct: 11.0 },
      { label: 'Red Vial Rural y Caminos', value: 48, pct: 9.6 },
    ],
  },
};

export interface ModelTableSummary {
  name: string;
  type: string;
  rows: string;
  purpose: string;
}

export interface PowerQueryRename {
  original: string;
  renamed: string;
  note: string;
}

export interface FactColumn {
  name: string;
  type: 'Entero' | 'Fecha y hora' | 'Texto';
  description: string;
  observedValues: string;
  relatedControls: number[];
  isPii?: boolean;
}

export interface CalendarColumn {
  name: string;
  type: 'Fecha' | 'Entero' | 'Texto';
  visible: boolean;
  folder: string;
  sortBy: string;
  description: string;
}

export interface QualityControl {
  orden: number;
  control: string;
  severidad: 'Alta' | 'Media' | 'Baja';
  criterio: string;
  afectadas: number;
  evaluadas: number;
  porcentaje: number;
  estado: 'ALERTA' | 'OK';
  hallazgoDetalle: string;
  impactoAnalitico: string;
  ejemplos?: string;
}

export interface QualityTableColumn {
  name: string;
  type: string;
  visible?: boolean;
  description: string;
}

export interface DaxMeasure {
  name: string;
  table: 'Hechos' | 'Calidad de Datos';
  folder: string;
  group: 'Métricas Dashboard' | 'Serie temporal' | 'Calidad de Datos';
  format: string;
  calculates: string;
  note?: string;
}

export interface ModelRelationship {
  from: string;
  to: string;
  active: boolean;
  filterDirection: string;
  usage: string;
}

export interface ModelWarning {
  id: string;
  title: string;
  severity: 'Crítica' | 'Atención' | 'Privacidad' | 'Vigencia';
  description: string;
}

export const MODEL_SUMMARY_TABLES: ModelTableSummary[] = [
  {
    name: 'ruralconecta_solicitudes_completas_20260810',
    type: 'Importada (CSV)',
    rows: '500',
    purpose: 'Hechos: una fila por gestión (solicitud)',
  },
  {
    name: 'Calendario',
    type: 'Calculada (DAX)',
    rows: '365',
    purpose: 'Dimensión de fechas, del 01/01/2026 al 31/12/2026',
  },
  {
    name: 'Calidad de Datos',
    type: 'Calculada (DAX)',
    rows: '14',
    purpose: 'Resultado de los 14 controles de calidad',
  },
  {
    name: 'Calidad Gestiones Afectadas',
    type: 'Calculada (DAX)',
    rows: '2.056',
    purpose: 'Una fila por gestión y control incumplido; sirve para el drillthrough',
  },
  {
    name: 'LocalDateTable_* y DateTableTemplate_*',
    type: 'Automáticas',
    rows: 'n/d',
    purpose: 'Tablas ocultas que genera Power BI con Fecha y hora automáticas; no se documentan',
  },
];

export const DATA_FLOW_STEPS = [
  {
    step: '01',
    title: 'CSV de origen',
    detail: 'Archivo ruralconecta_solicitudes_completas_20260810.csv con 500 solicitudes registradas.',
  },
  {
    step: '02',
    title: 'Power Query',
    detail: 'Tipado de columnas y 5 renombres semánticos (barrio → Paraje, categoria → Categoría, es_urgente → Tipo, estado → Estado, zona → Zona).',
  },
  {
    step: '03',
    title: 'Tabla de hechos',
    detail: 'Carga en ruralconecta_solicitudes_completas_20260810 con 15 columnas documentadas y 19 medidas de gestión y serie temporal.',
  },
  {
    step: '04',
    title: 'Calendario y Calidad (DAX)',
    detail: 'Relación activa/inactiva con Calendario (365 días) y generación automática de Calidad de Datos (14 controles) y Gestiones Afectadas (2.056 filas).',
  },
];

export const POWER_QUERY_RENAMES: PowerQueryRename[] = [
  { original: 'barrio', renamed: 'Paraje', note: 'Adaptación terminológica al ámbito rural' },
  { original: 'categoria', renamed: 'Categoría', note: 'Normalización ortográfica para visuales' },
  { original: 'es_urgente', renamed: 'Tipo', note: 'Conserva este nombre por dependencia de medidas y calidad' },
  { original: 'estado', renamed: 'Estado', note: 'Capitalización uniforme' },
  { original: 'zona', renamed: 'Zona', note: 'Capitalización uniforme' },
];

export const FACT_COLUMNS: FactColumn[] = [
  {
    name: 'nro_gestion',
    type: 'Entero',
    description: 'Identificador único de la gestión',
    observedValues: '102 a 601; 500 valores distintos, sin duplicados',
    relatedControls: [12],
  },
  {
    name: 'fecha_creacion',
    type: 'Fecha y hora',
    description: 'Momento de creación de la gestión',
    observedValues: '10/05/2026 22:51:59 a 08/08/2026 07:51:59; todas terminan en minuto 51 y segundo 59',
    relatedControls: [3, 13],
  },
  {
    name: 'fecha_resolucion',
    type: 'Fecha y hora',
    description: 'Momento de resolución; vacía si no está resuelta',
    observedValues: '13/05/2026 a 12/08/2026; 190 vacías',
    relatedControls: [4, 5, 6, 7],
  },
  {
    name: 'Estado',
    type: 'Texto',
    description: 'Estado de avance de la gestión',
    observedValues: 'RESUELTO (310), EN PROCESO (100), EN REVISION (50), PENDIENTE (40)',
    relatedControls: [6, 7, 14],
  },
  {
    name: 'prioridad',
    type: 'Texto',
    description: 'Prioridad asignada a la gestión',
    observedValues: 'ALTA (242), BAJA (132), MEDIA (126)',
    relatedControls: [8, 9],
  },
  {
    name: 'Categoría',
    type: 'Texto',
    description: 'Categoría temática de la solicitud',
    observedValues: '8 valores distintos (Medio Ambiente, Convivencia, Infraestructura, etc.)',
    relatedControls: [],
  },
  {
    name: 'subcategoria',
    type: 'Texto',
    description: 'Subcategoría específica dentro de la categoría',
    observedValues: '35 valores distintos',
    relatedControls: [],
  },
  {
    name: 'Paraje',
    type: 'Texto',
    description: 'Paraje geográfico de la gestión (renombrado desde barrio)',
    observedValues: 'Paraje Norte, Paraje Centro, Paraje Sur (valores genéricos)',
    relatedControls: [2, 14],
  },
  {
    name: 'Zona',
    type: 'Texto',
    description: 'Zona geográfica de la gestión',
    observedValues: 'Centro (177), Norte (162), Sur (161)',
    relatedControls: [2],
  },
  {
    name: 'comentario',
    type: 'Texto',
    description: 'Texto libre ingresado en la solicitud',
    observedValues: '500 valores distintos, sin vacíos',
    relatedControls: [],
    isPii: true,
  },
  {
    name: 'score_sentimiento',
    type: 'Entero',
    description: 'Puntaje de sentimiento del comentario (escala de negativo a positivo)',
    observedValues: 'De −89 a 39 (promedio −22,3)',
    relatedControls: [],
  },
  {
    name: 'Tipo',
    type: 'Texto',
    description: 'Marca de urgencia (en el CSV original se llama es_urgente)',
    observedValues: 'SÍ (303), NO (197)',
    relatedControls: [8, 9],
  },
  {
    name: 'solicitante_nombre',
    type: 'Texto',
    description: 'Nombre de quien realiza la solicitud',
    observedValues: '53 valores distintos',
    relatedControls: [],
    isPii: true,
  },
  {
    name: 'solicitante_dni',
    type: 'Entero',
    description: 'DNI del solicitante',
    observedValues: '53 valores distintos; máximo observado 99.998.888',
    relatedControls: [10, 11, 14],
    isPii: true,
  },
  {
    name: 'gestor_asignado',
    type: 'Texto',
    description: 'Persona o usuario a cargo de la gestión',
    observedValues: 'Un solo valor en toda la tabla: Test Vecino',
    relatedControls: [1, 14],
  },
];

export const CALENDAR_COLUMNS: CalendarColumn[] = [
  {
    name: 'Fecha',
    type: 'Fecha',
    visible: true,
    folder: 'Raíz',
    sortBy: '—',
    description: 'Fecha del día sin hora. Clave de relación con fecha_creacion (activa) y fecha_resolucion (inactiva)',
  },
  {
    name: 'Año',
    type: 'Entero',
    visible: true,
    folder: 'Año y trimestre',
    sortBy: '—',
    description: 'Año calendario',
  },
  {
    name: 'Trimestre',
    type: 'Texto',
    visible: true,
    folder: 'Año y trimestre',
    sortBy: 'Trimestre Núm',
    description: 'Trimestre como texto, de T1 a T4',
  },
  {
    name: 'Trimestre Núm',
    type: 'Entero',
    visible: false,
    folder: 'Año y trimestre',
    sortBy: '—',
    description: 'Número de trimestre, de 1 a 4; auxiliar de orden',
  },
  {
    name: 'Mes',
    type: 'Texto',
    visible: true,
    folder: 'Mes',
    sortBy: 'Mes Núm',
    description: 'Nombre completo del mes en español',
  },
  {
    name: 'Mes Corto',
    type: 'Texto',
    visible: true,
    folder: 'Mes',
    sortBy: 'Mes Núm',
    description: 'Nombre abreviado del mes en español',
  },
  {
    name: 'Mes Núm',
    type: 'Entero',
    visible: false,
    folder: 'Mes',
    sortBy: '—',
    description: 'Número de mes, de 1 a 12; auxiliar de orden',
  },
  {
    name: 'Año-Mes',
    type: 'Texto',
    visible: true,
    folder: 'Mes',
    sortBy: 'Año-Mes Núm',
    description: 'Año y mes con formato aaaa-mm, útil para ejes mensuales',
  },
  {
    name: 'Año-Mes Núm',
    type: 'Entero',
    visible: false,
    folder: 'Mes',
    sortBy: '—',
    description: 'Año y mes como número aaaamm; auxiliar de orden',
  },
  {
    name: 'Semana ISO',
    type: 'Entero',
    visible: true,
    folder: 'Semana y día',
    sortBy: '—',
    description: 'Semana ISO 8601 del año; la semana empieza el lunes',
  },
  {
    name: 'Día Semana',
    type: 'Texto',
    visible: true,
    folder: 'Semana y día',
    sortBy: 'Día Semana Núm',
    description: 'Nombre del día de la semana en español',
  },
  {
    name: 'Día Semana Núm',
    type: 'Entero',
    visible: false,
    folder: 'Semana y día',
    sortBy: '—',
    description: 'Día de la semana, lunes = 1 y domingo = 7; auxiliar de orden',
  },
  {
    name: 'Día del Mes',
    type: 'Entero',
    visible: true,
    folder: 'Semana y día',
    sortBy: '—',
    description: 'Día del mes, de 1 a 31',
  },
  {
    name: 'Es Fin de Semana',
    type: 'Texto',
    visible: true,
    folder: 'Semana y día',
    sortBy: '—',
    description: 'Sí si es sábado o domingo, No en otro caso; no considera feriados',
  },
];

export const QUALITY_CONTROLS: QualityControl[] = [
  {
    orden: 1,
    control: 'Gestor de prueba',
    severidad: 'Alta',
    criterio: 'Gestor asignado que contiene la palabra test',
    afectadas: 500,
    evaluadas: 500,
    porcentaje: 100.0,
    estado: 'ALERTA',
    hallazgoDetalle: 'Las 500 gestiones del modelo figuran asignadas al mismo usuario: «Test Vecino».',
    impactoAnalitico: 'Invalida cualquier análisis de carga de trabajo o desempeño por operador y confirma que el lote es de prueba.',
    ejemplos: 'Valor único observado: Test Vecino (500 de 500 filas).',
  },
  {
    orden: 2,
    control: 'Parajes genéricos',
    severidad: 'Media',
    criterio: 'Paraje igual a «Paraje» más la zona (valor de relleno)',
    afectadas: 500,
    evaluadas: 500,
    porcentaje: 100.0,
    estado: 'ALERTA',
    hallazgoDetalle: 'No hay localidades rurales reales cargadas: solo figuran Paraje Norte, Paraje Centro y Paraje Sur.',
    impactoAnalitico: 'Impide priorizar intervenciones territoriales reales a nivel de paraje o comunidad rural.',
    ejemplos: 'Paraje Centro (177), Paraje Norte (162), Paraje Sur (161).',
  },
  {
    orden: 3,
    control: 'Mismo minuto:segundo de creación',
    severidad: 'Alta',
    criterio: 'Más del 5% de las gestiones comparte el mismo minuto y segundo de creación',
    afectadas: 500,
    evaluadas: 500,
    porcentaje: 100.0,
    estado: 'ALERTA',
    hallazgoDetalle: 'El 100% de las marcas temporales de creación termina exactamente en el minuto 51 y segundo 59.',
    impactoAnalitico: 'Patrón mecánico incompatible con carga humana real; evidencia generación sintética o por script.',
    ejemplos: 'Rango observado: 10/05/2026 22:51:59 a 08/08/2026 07:51:59.',
  },
  {
    orden: 4,
    control: 'Resolución posterior a fecha de corte',
    severidad: 'Alta',
    criterio: 'fecha_resolucion en un día posterior al 10/08/2026',
    afectadas: 2,
    evaluadas: 500,
    porcentaje: 0.4,
    estado: 'ALERTA',
    hallazgoDetalle: 'Dos solicitudes presentan fecha de resolución posterior a la fecha de corte tomada del nombre del archivo (10/08/2026).',
    impactoAnalitico: 'Rompe la coherencia temporal del corte y dispara alerta de severidad Alta (estado NO CONFIABLE).',
    ejemplos: 'Drillthrough en Power BI: gestiones n.º 372 y n.º 471 (resueltas hasta el 12/08/2026).',
  },
  {
    orden: 5,
    control: 'Resolución anterior a la creación',
    severidad: 'Alta',
    criterio: 'fecha_resolucion menor que fecha_creacion',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'No se registran gestiones resueltas antes de haber sido creadas.',
    impactoAnalitico: 'Secuencia cronológica creación → resolución verificada sin anomalías.',
  },
  {
    orden: 6,
    control: 'Resuelta sin fecha de resolución',
    severidad: 'Alta',
    criterio: 'Estado RESUELTO con fecha_resolucion vacía',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'Las 310 gestiones en estado RESUELTO cuentan con su correspondiente fecha de resolución.',
    impactoAnalitico: 'Permite calcular el tiempo promedio de resolución sin pérdida de casos cerrados.',
  },
  {
    orden: 7,
    control: 'Fecha de resolución en gestión no resuelta',
    severidad: 'Media',
    criterio: 'Estado distinto de RESUELTO con fecha_resolucion cargada',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'Ninguna de las 190 gestiones abiertas (PENDIENTE, EN PROCESO, EN REVISION) tiene fecha de resolución.',
    impactoAnalitico: 'Consistencia verificada entre estado abierto y fecha de cierre nula.',
  },
  {
    orden: 8,
    control: 'Urgente con prioridad no ALTA',
    severidad: 'Media',
    criterio: 'Tipo SÍ con prioridad MEDIA o BAJA',
    afectadas: 61,
    evaluadas: 500,
    porcentaje: 12.2,
    estado: 'ALERTA',
    hallazgoDetalle: '61 gestiones marcadas como urgentes (Tipo = SÍ) fueron clasificadas con prioridad MEDIA o BAJA.',
    impactoAnalitico: 'Afecta la interpretación de urgencia y demuestra falta de criterio unificado en la carga.',
    ejemplos: '303 urgentes frente a 242 casos con prioridad ALTA → 61 casos contradictorios.',
  },
  {
    orden: 9,
    control: 'Prioridad ALTA no urgente',
    severidad: 'Media',
    criterio: 'prioridad ALTA con Tipo NO',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'Todas las gestiones con prioridad ALTA (242) están marcadas como urgentes (Tipo = SÍ).',
    impactoAnalitico: 'No existen casos de prioridad alta excluidos de la marca de urgencia.',
  },
  {
    orden: 10,
    control: 'DNI fuera de rango plausible',
    severidad: 'Media',
    criterio: 'DNI menor a 1.000.000 o mayor o igual a 99.000.000',
    afectadas: 8,
    evaluadas: 500,
    porcentaje: 1.6,
    estado: 'ALERTA',
    hallazgoDetalle: '8 gestiones registran un DNI fuera del rango plausible para documentos reales.',
    impactoAnalitico: 'Afecta la identificación única de solicitantes; valor máximo observado: 99.998.888.',
    ejemplos: 'Incluye registros con DNI de prueba como 99.998.888.',
  },
  {
    orden: 11,
    control: 'Solicitantes con más de 5 gestiones',
    severidad: 'Baja',
    criterio: 'DNI que figura en más de 5 gestiones (umbral orientativo)',
    afectadas: 485,
    evaluadas: 500,
    porcentaje: 97.0,
    estado: 'ALERTA',
    hallazgoDetalle: 'Solo 53 DNI distintos concentran las 500 gestiones; 485 filas pertenecen a DNI con más de 5 solicitudes.',
    impactoAnalitico: 'Indicador orientativo de alta concentración de solicitantes (común en datasets simulados).',
    ejemplos: 'Promedio de 9,4 gestiones por solicitante sobre 53 DNI únicos.',
  },
  {
    orden: 12,
    control: 'Número de gestión duplicado',
    severidad: 'Alta',
    criterio: 'nro_gestion repetido',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'Los 500 identificadores (del 102 al 601) son únicos, sin duplicaciones.',
    impactoAnalitico: 'Integridad de clave primaria garantizada en la tabla de hechos.',
  },
  {
    orden: 13,
    control: 'Fecha de creación futura',
    severidad: 'Alta',
    criterio: 'fecha_creacion posterior a la fecha actual',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'Ninguna gestión presenta fecha de creación posterior a la fecha de evaluación (05/12/2026).',
    impactoAnalitico: 'Ausencia de registros con fechas futuras erróneas.',
  },
  {
    orden: 14,
    control: 'Campos clave vacíos',
    severidad: 'Media',
    criterio: 'Estado, DNI, gestor o paraje vacíos',
    afectadas: 0,
    evaluadas: 500,
    porcentaje: 0.0,
    estado: 'OK',
    hallazgoDetalle: 'Completitud del 100% en Estado, solicitante_dni, gestor_asignado y Paraje.',
    impactoAnalitico: 'No hay nulos estructurales en campos obligatorios (aunque varios contienen valores de prueba).',
  },
];

export const QUALITY_TABLE_COLUMNS: QualityTableColumn[] = [
  { name: 'Orden', type: 'Entero', visible: false, description: 'Orden de presentación de los controles, de 1 a 14' },
  { name: 'Control', type: 'Texto', visible: true, description: 'Nombre corto del control; se ordena por Orden' },
  { name: 'Descripción', type: 'Texto', visible: true, description: 'Qué verifica el control y qué criterio o umbral usa' },
  { name: 'Severidad', type: 'Texto', visible: true, description: 'Alta (invalida el análisis), Media (afecta la interpretación) o Baja (orientativo)' },
  { name: 'Gestiones Afectadas', type: 'Entero', visible: true, description: 'Gestiones que incumplen el control; queda vacía si no hay ninguna' },
  { name: 'Gestiones Evaluadas', type: 'Entero', visible: true, description: 'Total de gestiones evaluadas' },
  { name: '% Afectado', type: 'Decimal', visible: true, description: 'Afectadas sobre evaluadas, con formato de porcentaje' },
  { name: 'Estado', type: 'Texto', visible: true, description: 'OK si ninguna gestión incumple; ALERTA si al menos una incumple' },
];

export const AFFECTED_CASES_COLUMNS: QualityTableColumn[] = [
  { name: 'Control', type: 'Texto', description: 'Nombre del control incumplido; clave de relación con Calidad de Datos' },
  { name: 'nro_gestion', type: 'Entero', description: 'Número de la gestión que incumple el control' },
  { name: 'Fecha de creación', type: 'Fecha y hora', description: 'Fecha y hora de creación, con formato dd/mm/aaaa hh:mm' },
  { name: 'Fecha de resolución', type: 'Fecha y hora', description: 'Fecha y hora de resolución; vacía si no está resuelta' },
  { name: 'Estado de la gestión', type: 'Texto', description: 'Estado de la gestión' },
  { name: 'prioridad', type: 'Texto', description: 'Prioridad de la gestión' },
  { name: 'Zona', type: 'Texto', description: 'Zona de la gestión' },
  { name: 'Paraje', type: 'Texto', description: 'Paraje de la gestión' },
  { name: 'Gestor asignado', type: 'Texto', description: 'Gestor asignado a la gestión' },
  { name: 'DNI solicitante', type: 'Entero', description: 'DNI del solicitante (dato personal sensible en producción)' },
];

export const DAX_MEASURES: DaxMeasure[] = [
  // Métricas Dashboard (10)
  { name: 'Total Gestiones', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '#,0', calculates: 'Cantidad total de gestiones' },
  { name: 'Gestiones Resueltas', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '#,0', calculates: 'Gestiones en estado RESUELTO' },
  { name: 'Gestiones Pendientes', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '#,0', calculates: 'Gestiones en estado PENDIENTE' },
  { name: 'Gestiones En Proceso', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '#,0', calculates: 'Gestiones en estado EN PROCESO' },
  { name: 'Gestiones En Revisión', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '#,0', calculates: 'Gestiones en estado EN REVISION' },
  { name: 'Gestiones Urgentes', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '#,0', calculates: 'Gestiones con Tipo igual a SÍ' },
  { name: '% Resueltas', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '0.0%', calculates: 'Resueltas sobre el total' },
  { name: '% Urgentes', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '0.0%', calculates: 'Urgentes sobre el total' },
  { name: 'Tiempo Prom Resolución (días)', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '0.0', calculates: 'Promedio de días entre creación y resolución en las gestiones resueltas; cuenta cambios de día calendario' },
  { name: 'Score Sentimiento Promedio', table: 'Hechos', folder: 'Métricas Dashboard', group: 'Métricas Dashboard', format: '0.0', calculates: 'Promedio de score_sentimiento' },
  // Serie temporal (9)
  { name: 'Gestiones Creadas Acumuladas', table: 'Hechos', folder: 'Serie temporal\\Creadas', group: 'Serie temporal', format: '#,0', calculates: 'Creadas desde el inicio hasta la fecha del contexto' },
  { name: 'Gestiones YTD', table: 'Hechos', folder: 'Serie temporal\\Creadas', group: 'Serie temporal', format: '#,0', calculates: 'Creadas en el año hasta la fecha del contexto' },
  { name: 'Gestiones Promedio Móvil 7d', table: 'Hechos', folder: 'Serie temporal\\Creadas', group: 'Serie temporal', format: '0.0', calculates: 'Promedio diario de creadas en los últimos 7 días' },
  { name: 'Gestiones Mes Anterior', table: 'Hechos', folder: 'Serie temporal\\Comparación mensual', group: 'Serie temporal', format: '#,0', calculates: 'Creadas en el mismo período del mes anterior' },
  { name: 'Var. Gestiones vs Mes Anterior', table: 'Hechos', folder: 'Serie temporal\\Comparación mensual', group: 'Serie temporal', format: '+#,0;-#,0;0', calculates: 'Diferencia absoluta contra el mes anterior' },
  { name: 'Var. % Gestiones vs Mes Anterior', table: 'Hechos', folder: 'Serie temporal\\Comparación mensual', group: 'Serie temporal', format: '+0.0%;-0.0%;0.0%', calculates: 'Variación porcentual contra el mes anterior' },
  { name: 'Gestiones Resueltas por Fecha Resolución', table: 'Hechos', folder: 'Serie temporal\\Resolución y backlog', group: 'Serie temporal', format: '#,0', calculates: 'Resueltas ubicadas por su fecha de resolución (relación inactiva con USERELATIONSHIP)' },
  { name: 'Gestiones Resueltas Acumuladas', table: 'Hechos', folder: 'Serie temporal\\Resolución y backlog', group: 'Serie temporal', format: '#,0', calculates: 'Resueltas acumuladas hasta la fecha del contexto' },
  { name: 'Gestiones Abiertas al Cierre', table: 'Hechos', folder: 'Serie temporal\\Resolución y backlog', group: 'Serie temporal', format: '#,0', calculates: 'Backlog: creadas acumuladas menos resueltas acumuladas' },
  // Calidad de Datos (10)
  { name: 'Controles Evaluados', table: 'Calidad de Datos', folder: 'Resumen', group: 'Calidad de Datos', format: '0', calculates: 'Cantidad de controles evaluados (14)' },
  { name: 'Controles con Alerta', table: 'Calidad de Datos', folder: 'Resumen', group: 'Calidad de Datos', format: '0', calculates: 'Controles con al menos una gestión afectada (7)' },
  { name: 'Controles con Alerta Alta', table: 'Calidad de Datos', folder: 'Resumen', group: 'Calidad de Datos', format: '0', calculates: 'Controles en ALERTA de severidad Alta (3)' },
  { name: '% Controles OK', table: 'Calidad de Datos', folder: 'Resumen', group: 'Calidad de Datos', format: '0.0%', calculates: 'Controles sin alerta sobre el total (50,0%)' },
  { name: 'Estado General de Datos', table: 'Calidad de Datos', folder: 'Resumen', group: 'Calidad de Datos', format: 'Texto', calculates: 'NO CONFIABLE si hay alerta Alta, REVISAR si hay solo Media o Baja, CONFIABLE si no hay alertas' },
  { name: 'Gestiones Afectadas (valor)', table: 'Calidad de Datos', folder: 'Detalle', group: 'Calidad de Datos', format: '#,0', calculates: 'Afectadas del control en contexto; muestra 0 si no hay ninguna' },
  { name: '% Afectado (valor)', table: 'Calidad de Datos', folder: 'Detalle', group: 'Calidad de Datos', format: '0.0%', calculates: 'Porcentaje afectado del control en contexto; muestra 0% si no hay ninguna' },
  { name: 'Color Estado General', table: 'Calidad de Datos', folder: 'Formato condicional', group: 'Calidad de Datos', format: 'Hex', calculates: 'Color hexadecimal para la tarjeta de estado general' },
  { name: 'Color Estado Control', table: 'Calidad de Datos', folder: 'Formato condicional', group: 'Calidad de Datos', format: 'Hex', calculates: 'Color hexadecimal según ALERTA u OK' },
  {
    name: 'Color Severidad',
    table: 'Calidad de Datos',
    folder: 'Formato condicional',
    group: 'Calidad de Datos',
    format: 'Hex',
    calculates: 'Color hexadecimal según Alta, Media o Baja',
    note: 'La expresión actual no define color por defecto: devuelve vacío cuando hay varias severidades en contexto, aunque su descripción en el modelo todavía indica gris.',
  },
];

export const MODEL_RELATIONSHIPS: ModelRelationship[] = [
  {
    from: 'Hechos[fecha_creacion]',
    to: 'Calendario[Fecha]',
    active: true,
    filterDirection: 'Un sentido',
    usage: 'Análisis principal por fecha de creación; ignora la componente horaria',
  },
  {
    from: 'Hechos[fecha_resolucion]',
    to: 'Calendario[Fecha]',
    active: false,
    filterDirection: 'Un sentido',
    usage: 'Análisis por fecha de resolución mediante USERELATIONSHIP; ignora la hora',
  },
  {
    from: 'Calidad Gestiones Afectadas[Control]',
    to: 'Calidad de Datos[Control]',
    active: true,
    filterDirection: 'Un sentido',
    usage: 'Habilita el drillthrough desde un control incumplido hacia el listado de gestiones afectadas',
  },
  {
    from: 'Hechos[fecha_creacion]',
    to: 'LocalDateTable (automática)',
    active: true,
    filterDirection: 'Un sentido',
    usage: 'Relación interna generada automáticamente por Power BI',
  },
  {
    from: 'Hechos[fecha_resolucion]',
    to: 'LocalDateTable (automática)',
    active: true,
    filterDirection: 'Un sentido',
    usage: 'Relación interna generada automáticamente por Power BI',
  },
];

export const MODEL_WARNINGS: ModelWarning[] = [
  {
    id: 'warn-1',
    title: 'Los datos cargados son de prueba',
    severity: 'Crítica',
    description:
      'Hay un solo gestor (Test Vecino), parajes de relleno y todas las horas de creación terminan en 51:59. La tabla Calidad de Datos marca el modelo como NO CONFIABLE (3 controles de severidad Alta en alerta). No usar los indicadores como datos reales hasta recargar desde la fuente de producción.',
  },
  {
    id: 'warn-2',
    title: 'Semántica de la columna Tipo',
    severity: 'Atención',
    description:
      'La columna Tipo guarda la marca de urgencia (SÍ o NO, proveniente de es_urgente en el CSV) y no un tipo de gestión. Conserva ese nombre porque las medidas DAX y los controles de calidad dependen de él.',
  },
  {
    id: 'warn-3',
    title: 'Protección de datos personales',
    severity: 'Privacidad',
    description:
      'Los campos solicitante_nombre, solicitante_dni y comentario identifican personas. Restringir el acceso a la página de detalle o retirar estas columnas antes de compartir el informe con datos reales de producción.',
  },
  {
    id: 'warn-4',
    title: 'Vigencia de los valores observados',
    severity: 'Vigencia',
    description:
      'Todos los recuentos y métricas documentados corresponden al estado del modelo observado el 05/12/2026 (con corte del CSV al 10/08/2026) y cambian automáticamente al recargar los datos.',
  },
];
