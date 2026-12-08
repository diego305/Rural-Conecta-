import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Database,
  Eye,
  EyeOff,
  FileText,
  Link2,
  Lock,
  Search,
  X,
} from 'lucide-react';
import {
  CALENDAR_COLUMNS,
  DATA_FLOW_STEPS,
  DAX_MEASURES,
  DOMAIN_BREAKDOWNS,
  FACT_COLUMNS,
  MODEL_META,
  MODEL_RELATIONSHIPS,
  MODEL_SUMMARY_TABLES,
  MODEL_WARNINGS,
  POWER_QUERY_RENAMES,
  QUALITY_CONTROLS,
} from '../data/dictionaryData';
import {
  QualityControlsPanel,
  type ControlEstadoFilter,
  type ControlSevFilter,
} from './QualityControlsPanel';

export type DictTab =
  | 'resumen'
  | 'hechos'
  | 'calendario'
  | 'calidad'
  | 'medidas'
  | 'relaciones';

type FactFilter = 'todos' | 'Texto' | 'Entero' | 'Fecha y hora' | 'con-controles' | 'pii';
type CalVisibility = 'todas' | 'visibles' | 'ocultas';
type MeasureGroup = 'todas' | 'Métricas Dashboard' | 'Serie temporal' | 'Calidad de Datos';

interface DataDictionarySectionProps {
  activeTab: DictTab;
  onTabChange: (tab: DictTab) => void;
}

export function DataDictionarySection({
  activeTab,
  onTabChange,
}: DataDictionarySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [factFilter, setFactFilter] = useState<FactFilter>('todos');
  const [calVisibility, setCalVisibility] = useState<CalVisibility>('todas');
  const [measureGroup, setMeasureGroup] = useState<MeasureGroup>('todas');
  const [controlEstado, setControlEstado] = useState<ControlEstadoFilter>('todos');
  const [controlSev, setControlSev] = useState<ControlSevFilter>('todas');
  const [expandedControl, setExpandedControl] = useState<number | null>(null);
  const [domainsExpanded, setDomainsExpanded] = useState(true);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFactCols = useMemo(() => {
    return FACT_COLUMNS.filter((col) => {
      const matchesFilter =
        factFilter === 'todos'
          ? true
          : factFilter === 'con-controles'
          ? col.relatedControls.length > 0
          : factFilter === 'pii'
          ? Boolean(col.isPii)
          : col.type === factFilter;

      const matchesSearch =
        !normalizedQuery ||
        col.name.toLowerCase().includes(normalizedQuery) ||
        col.description.toLowerCase().includes(normalizedQuery) ||
        col.observedValues.toLowerCase().includes(normalizedQuery) ||
        col.type.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesSearch;
    });
  }, [factFilter, normalizedQuery]);

  const filteredCalendarCols = useMemo(() => {
    return CALENDAR_COLUMNS.filter((col) => {
      const matchesVis =
        calVisibility === 'todas'
          ? true
          : calVisibility === 'visibles'
          ? col.visible
          : !col.visible;

      const matchesSearch =
        !normalizedQuery ||
        col.name.toLowerCase().includes(normalizedQuery) ||
        col.description.toLowerCase().includes(normalizedQuery) ||
        col.folder.toLowerCase().includes(normalizedQuery);

      return matchesVis && matchesSearch;
    });
  }, [calVisibility, normalizedQuery]);

  const filteredControls = useMemo(() => {
    return QUALITY_CONTROLS.filter((ctrl) => {
      const matchesEstado = controlEstado === 'todos' || ctrl.estado === controlEstado;
      const matchesSev = controlSev === 'todas' || ctrl.severidad === controlSev;
      const matchesSearch =
        !normalizedQuery ||
        ctrl.control.toLowerCase().includes(normalizedQuery) ||
        ctrl.criterio.toLowerCase().includes(normalizedQuery) ||
        ctrl.hallazgoDetalle.toLowerCase().includes(normalizedQuery) ||
        `#${ctrl.orden}` === normalizedQuery;

      return matchesEstado && matchesSev && matchesSearch;
    });
  }, [controlEstado, controlSev, normalizedQuery]);

  const filteredMeasures = useMemo(() => {
    return DAX_MEASURES.filter((m) => {
      const matchesGroup = measureGroup === 'todas' || m.group === measureGroup;
      const matchesSearch =
        !normalizedQuery ||
        m.name.toLowerCase().includes(normalizedQuery) ||
        m.calculates.toLowerCase().includes(normalizedQuery) ||
        m.folder.toLowerCase().includes(normalizedQuery) ||
        m.table.toLowerCase().includes(normalizedQuery);

      return matchesGroup && matchesSearch;
    });
  }, [measureGroup, normalizedQuery]);

  const filteredRelationships = useMemo(() => {
    if (!normalizedQuery) return MODEL_RELATIONSHIPS;
    return MODEL_RELATIONSHIPS.filter(
      (r) =>
        r.from.toLowerCase().includes(normalizedQuery) ||
        r.to.toLowerCase().includes(normalizedQuery) ||
        r.usage.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const handleJumpToControl = (controlOrder: number) => {
    setControlEstado('todos');
    setControlSev('todas');
    setSearchQuery('');
    setExpandedControl(controlOrder);
    onTabChange('calidad');
  };

  const handleJumpToTableTab = (tableName: string) => {
    if (tableName.startsWith('ruralconecta_')) {
      onTabChange('hechos');
    } else if (tableName === 'Calendario') {
      onTabChange('calendario');
    } else if (tableName.startsWith('Calidad')) {
      onTabChange('calidad');
    }
  };

  const tabs: { id: DictTab; label: string; count: string }[] = [
    { id: 'resumen', label: 'Resumen', count: '5' },
    { id: 'hechos', label: 'Hechos', count: `${filteredFactCols.length}/15` },
    { id: 'calendario', label: 'Calendario', count: `${filteredCalendarCols.length}/14` },
    { id: 'calidad', label: 'Calidad y controles', count: `${filteredControls.length}/14` },
    { id: 'medidas', label: 'Medidas DAX', count: `${filteredMeasures.length}/29` },
    { id: 'relaciones', label: 'Relaciones y avisos', count: `${filteredRelationships.length}` },
  ];

  const summaryStats: {
    label: string;
    value: string;
    detail: string;
    targetTab: DictTab;
  }[] = [
    {
      label: 'Tablas del modelo',
      value: '5',
      detail: '1 hechos · 3 DAX · automáticas',
      targetTab: 'resumen',
    },
    {
      label: 'Columnas documentadas',
      value: '47',
      detail: '15 hechos · 14 calendario · 18 calidad',
      targetTab: 'hechos',
    },
    {
      label: 'Controles de calidad',
      value: '14',
      detail: '7 OK · 7 alerta · 3 severidad Alta',
      targetTab: 'calidad',
    },
    {
      label: 'Medidas DAX',
      value: '29',
      detail: '10 gestión · 9 serie · 10 calidad',
      targetTab: 'medidas',
    },
  ];

  return (
    <section id="diccionario" className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
              <span className="font-mono font-medium text-[#14532D]">Diccionario de datos</span>
              <span aria-hidden="true">·</span>
              <span>Modelo {MODEL_META.modelName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Verificado el {MODEL_META.observedDate}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Estructura del modelo semántico
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Especificación verificada de tablas, columnas, dominios observados, renombres de Power Query, los 14 controles de calidad, las 29 medidas DAX y relaciones del modelo.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={MODEL_META.pdfDictionaryPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              PDF original (12 págs.)
            </a>
          </div>
        </div>

        {/* Clean 4-Column Model Overview Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {summaryStats.map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => onTabChange(stat.targetTab)}
              className="py-5 px-4 first:pl-0 last:pr-0 text-left group hover:bg-slate-50/70 transition-colors cursor-pointer"
            >
              <div className="text-xs font-medium text-slate-500 group-hover:text-slate-800 transition-colors">
                {stat.label}
              </div>
              <div className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">{stat.detail}</div>
            </button>
          ))}
        </div>

        {/* Navigation Tabs + Global Search */}
        <div className="mt-7 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Secciones del diccionario de datos"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200 w-fit"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}{' '}
                <span className="font-mono text-[11px] text-slate-400 ml-1 tabular-nums">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar columna, medida o control..."
              aria-label="Buscar en el diccionario de datos"
              className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm bg-[#F8F9FA] border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#14532D] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* TAB 1: Resumen del modelo y flujo */}
        {activeTab === 'resumen' && (
          <div className="space-y-8">
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Flujo de transformación y carga
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  CSV → Power Query → Modelo tabular
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-white">
                {DATA_FLOW_STEPS.map((item, idx) => (
                  <div key={item.step} className="p-5">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="font-mono font-semibold text-[#14532D]">
                        {item.step}
                      </span>
                      {idx < DATA_FLOW_STEPS.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 hidden lg:block" />
                      )}
                    </div>
                    <div className="font-semibold text-sm text-slate-900">{item.title}</div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">
                  1. Inventario de tablas del modelo
                </span>
                <span className="text-xs text-slate-500">
                  Seleccioná una tabla para inspeccionar sus columnas
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white text-xs font-semibold text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-3">Tabla</th>
                      <th className="px-5 py-3">Tipo</th>
                      <th className="px-5 py-3 text-right">Filas</th>
                      <th className="px-5 py-3">Propósito</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MODEL_SUMMARY_TABLES.map((t) => {
                      const isClickable = !t.name.startsWith('LocalDateTable');
                      return (
                        <tr
                          key={t.name}
                          onClick={() => isClickable && handleJumpToTableTab(t.name)}
                          className={
                            isClickable
                              ? 'hover:bg-slate-50 cursor-pointer transition-colors'
                              : 'text-slate-500'
                          }
                        >
                          <td className="px-5 py-3 font-mono text-xs font-medium text-slate-900">
                            <span
                              className={
                                isClickable ? 'text-[#14532D] hover:underline' : 'text-slate-500'
                              }
                            >
                              {t.name}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-xs text-slate-600 whitespace-nowrap">
                            {t.type}
                          </td>
                          <td className="px-5 py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                            {t.rows}
                          </td>
                          <td className="px-5 py-3 text-xs sm:text-sm text-slate-700">
                            {t.purpose}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 border border-slate-200 rounded-lg overflow-hidden">
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
                  <span className="text-sm font-semibold text-slate-900">
                    Renombres aplicados en Power Query
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <thead className="bg-white text-xs font-semibold text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="px-5 py-2.5">Columna CSV</th>
                        <th className="px-5 py-2.5">Nombre en modelo</th>
                        <th className="px-5 py-2.5">Observación</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {POWER_QUERY_RENAMES.map((r) => (
                        <tr key={r.original} className="hover:bg-slate-50/70">
                          <td className="px-5 py-2.5 font-mono text-slate-500">{r.original}</td>
                          <td className="px-5 py-2.5 font-mono font-semibold text-slate-900">
                            {r.renamed}
                          </td>
                          <td className="px-5 py-2.5 text-slate-600">{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F8F9FA] border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mb-2.5">
                    <Database className="w-4 h-4 text-[#14532D]" />
                    <span>Criterio de documentación</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Los tipos de dato, formatos, carpetas, órdenes y relaciones están verificados directamente contra el modelo semántico de Power BI.
                  </p>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Las descripciones de negocio de la tabla de hechos son{' '}
                    <strong className="font-semibold text-slate-800">inferidas</strong> a partir del nombre y contenido de cada columna, dado que no existe un diccionario oficial del sistema de origen.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-mono text-slate-500 break-all">
                  Origen: {MODEL_META.csvSource}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Tabla de Hechos */}
        {activeTab === 'hechos' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filtrar columnas de la tabla de hechos"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200"
              >
                {(
                  [
                    { value: 'todos', label: 'Todas (15)' },
                    { value: 'Texto', label: 'Texto' },
                    { value: 'Entero', label: 'Entero' },
                    { value: 'Fecha y hora', label: 'Fecha y hora' },
                    { value: 'con-controles', label: 'Con controles' },
                    { value: 'pii', label: 'Datos personales' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFactFilter(opt.value)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      factFilter === opt.value
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {filteredFactCols.length} de {FACT_COLUMNS.length} columnas
              </span>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              {filteredFactCols.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm text-slate-600">
                    No se encontraron columnas en la tabla de hechos con los filtros actuales.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFactFilter('todos');
                      setSearchQuery('');
                    }}
                    className="mt-3 px-3.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Columna</th>
                        <th className="px-4 py-3">Tipo</th>
                        <th className="px-4 py-3">Descripción (inferida)</th>
                        <th className="px-4 py-3">Valores observados</th>
                        <th className="px-4 py-3 text-right">Controles</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredFactCols.map((col) => (
                        <tr key={col.name} className="hover:bg-slate-50/70 align-top">
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <span>{col.name}</span>
                              {col.isPii && (
                                <span
                                  title="Identifica personas (dato personal sensible)"
                                  className="inline-flex items-center gap-0.5 text-[11px] font-sans font-medium text-[#B45309]"
                                >
                                  <Lock className="w-3 h-3" />
                                  PII
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                            {col.type}
                          </td>
                          <td className="px-4 py-3 text-xs sm:text-sm text-slate-700">
                            {col.description}
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600 leading-relaxed">
                            {col.observedValues}
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                            {col.relatedControls.length > 0 ? (
                              <div className="inline-flex flex-wrap justify-end gap-1.5">
                                {col.relatedControls.map((n) => (
                                  <button
                                    key={n}
                                    type="button"
                                    onClick={() => handleJumpToControl(n)}
                                    title={`Ver control #${n} en Calidad`}
                                    className="text-[#14532D] hover:underline font-medium cursor-pointer"
                                  >
                                    #{n}
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <span className="text-slate-400">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Section 2.1: Dominios de valores observados */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setDomainsExpanded((prev) => !prev)}
                aria-expanded={domainsExpanded}
                className="w-full px-5 py-3.5 bg-slate-50 flex items-center justify-between text-left hover:bg-slate-100/70 transition-colors cursor-pointer"
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-sm font-semibold text-slate-900">
                    2.1 Dominios de valores observados
                  </span>
                  <span className="text-xs text-slate-500">
                    Frecuencia exacta sobre las 500 filas del corte {MODEL_META.cutoffDate}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] whitespace-nowrap shrink-0">
                  {domainsExpanded ? 'Ocultar' : 'Mostrar'}
                  {domainsExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </span>
              </button>

              {domainsExpanded && (
                <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-200 bg-white">
                  {(['estados', 'prioridad', 'zonas', 'categorias'] as const).map((key) => {
                    const group = DOMAIN_BREAKDOWNS[key];
                    return (
                      <div key={key}>
                        <div className="pb-2 border-b border-slate-200">
                          <div className="text-xs font-semibold text-slate-900">
                            {group.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {group.subtitle}
                          </div>
                        </div>
                        <dl className="mt-2.5 space-y-1.5 text-xs">
                          {group.items.map((item) => (
                            <div
                              key={item.label}
                              className="flex items-baseline justify-between gap-2"
                            >
                              <dt className="text-slate-600 truncate" title={item.label}>
                                {item.label}
                              </dt>
                              <dd className="font-mono text-slate-900 tabular-nums shrink-0">
                                <span className="font-semibold">{item.value}</span>
                                <span className="text-slate-400 ml-1.5">
                                  {item.pct.toFixed(1).replace('.', ',')}%
                                </span>
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Calendario */}
        {activeTab === 'calendario' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filtrar columnas de Calendario por visibilidad"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200 w-fit"
              >
                {(
                  [
                    { value: 'todas', label: 'Todas (14)' },
                    { value: 'visibles', label: 'Visibles (10)' },
                    { value: 'ocultas', label: 'Ocultas de orden (4)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setCalVisibility(opt.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      calVisibility === opt.value
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-600">
                Jerarquía:{' '}
                <strong className="font-semibold text-slate-900">
                  Año → Trimestre → Mes → Día
                </strong>{' '}
                <span className="text-slate-400">·</span>{' '}
                <span className="tabular-nums">01/01/2026 al 31/12/2026 (365 días)</span>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              {filteredCalendarCols.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm text-slate-600">
                    No se encontraron columnas en la tabla Calendario para tu búsqueda.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCalVisibility('todas');
                      setSearchQuery('');
                    }}
                    className="mt-3 px-3.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Columna</th>
                        <th className="px-4 py-3">Tipo</th>
                        <th className="px-4 py-3">Visible</th>
                        <th className="px-4 py-3">Carpeta</th>
                        <th className="px-4 py-3">Se ordena por</th>
                        <th className="px-4 py-3">Descripción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredCalendarCols.map((col) => (
                        <tr key={col.name} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                            {col.name}
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600">{col.type}</td>
                          <td className="px-4 py-3 text-xs whitespace-nowrap">
                            {col.visible ? (
                              <span className="inline-flex items-center gap-1 text-[#15803D] font-medium">
                                <Eye className="w-3.5 h-3.5" /> Sí
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-slate-400">
                                <EyeOff className="w-3.5 h-3.5" /> Oculta
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                            {col.folder}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                            {col.sortBy}
                          </td>
                          <td className="px-4 py-3 text-xs sm:text-sm text-slate-700">
                            {col.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Calidad y 14 Controles */}
        {activeTab === 'calidad' && (
          <QualityControlsPanel
            filteredControls={filteredControls}
            controlEstado={controlEstado}
            onControlEstadoChange={setControlEstado}
            controlSev={controlSev}
            onControlSevChange={setControlSev}
            expandedControl={expandedControl}
            onToggleControl={(orden) =>
              setExpandedControl((prev) => (prev === orden ? null : orden))
            }
            onResetFilters={() => {
              setControlEstado('todos');
              setControlSev('todas');
              setSearchQuery('');
            }}
            searchQuery={searchQuery}
          />
        )}

        {/* TAB 5: Medidas DAX (29) */}
        {activeTab === 'medidas' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Filtrar medidas DAX por carpeta"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200"
              >
                {(
                  [
                    { value: 'todas', label: 'Todas (29)' },
                    { value: 'Métricas Dashboard', label: 'Métricas Dashboard (10)' },
                    { value: 'Serie temporal', label: 'Serie temporal (9)' },
                    { value: 'Calidad de Datos', label: 'Calidad de Datos (10)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setMeasureGroup(opt.value)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      measureGroup === opt.value
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {filteredMeasures.length} de {DAX_MEASURES.length} medidas
              </span>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              {filteredMeasures.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm text-slate-600">
                    No se encontraron medidas DAX para tu búsqueda o carpeta seleccionada.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMeasureGroup('todas');
                      setSearchQuery('');
                    }}
                    className="mt-3 px-3.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Medida</th>
                        <th className="px-4 py-3">Tabla</th>
                        <th className="px-4 py-3">Carpeta</th>
                        <th className="px-4 py-3">Formato</th>
                        <th className="px-4 py-3">Qué calcula</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMeasures.map((m) => (
                        <tr key={m.name} className="hover:bg-slate-50/70 align-top">
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900">
                            {m.name}
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                            {m.table}
                          </td>
                          <td className="px-4 py-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                            {m.folder}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-700 whitespace-nowrap">
                            {m.format}
                          </td>
                          <td className="px-4 py-3 text-xs sm:text-sm text-slate-700">
                            <div>{m.calculates}</div>
                            {m.note && (
                              <div className="mt-1.5 text-xs text-[#B45309]">
                                Nota técnica: {m.note}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: Relaciones y Advertencias */}
        {activeTab === 'relaciones' && (
          <div className="space-y-8">
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-[#14532D]" />
                <span className="text-sm font-semibold text-slate-900">
                  7. Relaciones del modelo semántico
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white text-xs font-semibold text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Desde (muchos)</th>
                      <th className="px-4 py-3">Hacia (uno)</th>
                      <th className="px-4 py-3">Activa</th>
                      <th className="px-4 py-3">Filtro</th>
                      <th className="px-4 py-3">Uso en el modelo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRelationships.map((rel, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                          {rel.from}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700 whitespace-nowrap">
                          {rel.to}
                        </td>
                        <td className="px-4 py-3 text-xs whitespace-nowrap font-medium">
                          {rel.active ? (
                            <span className="text-[#15803D]">Sí (Activa)</span>
                          ) : (
                            <span className="text-[#B45309]">No (USERELATIONSHIP)</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                          {rel.filterDirection}
                        </td>
                        <td className="px-4 py-3 text-xs sm:text-sm text-slate-700">
                          {rel.usage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-[#B91C1C]" />
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-slate-900">
                  8. Advertencias esenciales de uso y privacidad
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MODEL_WARNINGS.map((warn) => (
                  <div
                    key={warn.id}
                    className="p-5 bg-[#F8F9FA] border border-slate-200 rounded-lg"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-2">
                      <span className="font-semibold text-slate-900">{warn.title}</span>
                      <span
                        className={`font-semibold ${
                          warn.severity === 'Crítica'
                            ? 'text-[#B91C1C]'
                            : warn.severity === 'Privacidad'
                            ? 'text-[#B45309]'
                            : 'text-slate-600'
                        }`}
                      >
                        {warn.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{warn.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
