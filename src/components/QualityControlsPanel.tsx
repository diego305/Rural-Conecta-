import { Fragment } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  AFFECTED_CASES_COLUMNS,
  QUALITY_CONTROLS,
  QUALITY_TABLE_COLUMNS,
  type QualityControl,
} from '../data/dictionaryData';

export type ControlEstadoFilter = 'todos' | 'ALERTA' | 'OK';
export type ControlSevFilter = 'todas' | 'Alta' | 'Media' | 'Baja';

interface QualityControlsPanelProps {
  filteredControls: QualityControl[];
  controlEstado: ControlEstadoFilter;
  onControlEstadoChange: (val: ControlEstadoFilter) => void;
  controlSev: ControlSevFilter;
  onControlSevChange: (val: ControlSevFilter) => void;
  expandedControl: number | null;
  onToggleControl: (orden: number) => void;
  onResetFilters: () => void;
  searchQuery: string;
}

export function QualityControlsPanel({
  filteredControls,
  controlEstado,
  onControlEstadoChange,
  controlSev,
  onControlSevChange,
  expandedControl,
  onToggleControl,
  onResetFilters,
  searchQuery,
}: QualityControlsPanelProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredQualityCols = normalizedQuery
    ? QUALITY_TABLE_COLUMNS.filter(
        (c) =>
          c.name.toLowerCase().includes(normalizedQuery) ||
          c.description.toLowerCase().includes(normalizedQuery)
      )
    : QUALITY_TABLE_COLUMNS;

  const filteredAffectedCols = normalizedQuery
    ? AFFECTED_CASES_COLUMNS.filter(
        (c) =>
          c.name.toLowerCase().includes(normalizedQuery) ||
          c.description.toLowerCase().includes(normalizedQuery)
      )
    : AFFECTED_CASES_COLUMNS;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Filtrar controles por estado"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200"
            >
              {(
                [
                  { value: 'todos', label: `Todos (${QUALITY_CONTROLS.length})` },
                  { value: 'ALERTA', label: 'Alerta (7)' },
                  { value: 'OK', label: 'OK (7)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onControlEstadoChange(opt.value)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    controlEstado === opt.value
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Filtrar controles por severidad"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md border border-slate-200"
            >
              {(['todas', 'Alta', 'Media', 'Baja'] as const).map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => onControlSevChange(sev)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    controlSev === sev
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sev === 'todas' ? 'Toda severidad' : sev}
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {filteredControls.length} controles · clic en una fila para ver detalle
          </span>
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          {filteredControls.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-slate-600">
                No hay controles de calidad que coincidan con el filtro aplicado.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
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
                    <th className="px-4 py-3 w-12">#</th>
                    <th className="px-4 py-3">Control</th>
                    <th className="px-4 py-3">Criterio evaluado</th>
                    <th className="px-4 py-3">Severidad</th>
                    <th className="px-4 py-3 text-right">Afectadas</th>
                    <th className="px-4 py-3 text-right">%</th>
                    <th className="px-4 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredControls.map((ctrl) => {
                    const isExpanded = expandedControl === ctrl.orden;
                    return (
                      <Fragment key={ctrl.orden}>
                        <tr
                          onClick={() => onToggleControl(ctrl.orden)}
                          className={`cursor-pointer transition-colors ${
                            isExpanded ? 'bg-slate-50' : 'hover:bg-slate-50/70'
                          }`}
                        >
                          <td className="px-4 py-3 font-mono text-xs text-slate-400 tabular-nums">
                            {ctrl.orden}
                          </td>
                          <td className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-900">
                            <div className="flex items-center gap-1.5">
                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              )}
                              <span>{ctrl.control}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600">{ctrl.criterio}</td>
                          <td className="px-4 py-3 text-xs font-medium whitespace-nowrap">
                            <span
                              className={
                                ctrl.severidad === 'Alta'
                                  ? 'text-[#B91C1C]'
                                  : ctrl.severidad === 'Media'
                                  ? 'text-[#B45309]'
                                  : 'text-slate-600'
                              }
                            >
                              {ctrl.severidad}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                            {ctrl.afectadas}
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-xs text-slate-600 tabular-nums">
                            {ctrl.porcentaje.toFixed(1).replace('.', ',')}%
                          </td>
                          <td className="px-4 py-3 font-mono text-xs font-semibold whitespace-nowrap">
                            <span
                              className={
                                ctrl.estado === 'ALERTA' ? 'text-[#B91C1C]' : 'text-[#15803D]'
                              }
                            >
                              {ctrl.estado}
                            </span>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="bg-[#F8F9FA]">
                            <td colSpan={7} className="px-6 py-4 text-xs sm:text-sm">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-slate-900 mb-1">
                                    Hallazgo observado
                                  </div>
                                  <p className="text-slate-700 leading-relaxed break-words [overflow-wrap:anywhere]">
                                    {ctrl.hallazgoDetalle}
                                  </p>
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-slate-900 mb-1">
                                    Impacto en el modelo
                                  </div>
                                  <p className="text-slate-700 leading-relaxed break-words [overflow-wrap:anywhere]">
                                    {ctrl.impactoAnalitico}
                                  </p>
                                </div>
                              </div>
                              {ctrl.ejemplos && (
                                <div className="mt-3 pt-2.5 border-t border-slate-200 font-mono text-xs text-slate-600 break-words [overflow-wrap:anywhere]">
                                  Referencia: {ctrl.ejemplos}
                                </div>
                              )}
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Schema of Both Quality Calculated Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="min-w-0 border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
            <div className="text-sm font-semibold text-slate-900">
              4. Esquema: Calidad de Datos (14 filas)
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Tabla calculada con un renglón por control. Se recalcula en cada refresco.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-white text-xs font-semibold text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5">Columna</th>
                  <th className="px-4 py-2.5">Tipo</th>
                  <th className="px-4 py-2.5">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQualityCols.map((c) => (
                  <tr key={c.name} className="hover:bg-slate-50/70">
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                      {c.name}
                      {c.visible === false && (
                        <span className="ml-1.5 font-sans font-normal text-[11px] text-slate-400">
                          (oculta)
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600 whitespace-nowrap">
                      {c.type}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-700">{c.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="min-w-0 border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
            <div className="text-sm font-semibold text-slate-900">
              5. Esquema: Calidad Gestiones Afectadas (2.056 filas)
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Una fila por gestión y control incumplido; habilita el drillthrough desde cada control.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-white text-xs font-semibold text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5">Columna</th>
                  <th className="px-4 py-2.5">Tipo</th>
                  <th className="px-4 py-2.5">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAffectedCols.map((c) => (
                  <tr key={c.name} className="hover:bg-slate-50/70">
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                      {c.name}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600 whitespace-nowrap">
                      {c.type}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-700">{c.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
