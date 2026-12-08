import { useState } from 'react';
import { ArrowDown, ExternalLink, Maximize2, Minimize2, RotateCw } from 'lucide-react';
import { MODEL_META } from '../data/dictionaryData';

interface PowerBiShowcaseProps {
  onJumpToDictionary: () => void;
}

export function PowerBiShowcase({ onJumpToDictionary }: PowerBiShowcaseProps) {
  const [theaterMode, setTheaterMode] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  const handleReload = () => {
    setIframeKey((k) => k + 1);
  };

  return (
    <section id="tablero" className="pt-8 pb-12 lg:pt-10 lg:pb-16 border-b border-slate-200 bg-[#F8F9FA]">
      <div
        className={`${
          theaterMode ? 'max-w-[1440px]' : 'max-w-7xl'
        } mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-200`}
      >
        {/* Minimal Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
              <span className="font-mono font-medium text-[#14532D]">{MODEL_META.modelName}</span>
              <span aria-hidden="true">·</span>
              <span>{MODEL_META.region}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Corte CSV {MODEL_META.cutoffDate}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Verificado {MODEL_META.observedDate}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Tablero Rural Conecta
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Informe interactivo de Power BI y documentación técnica completa del modelo semántico.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTheaterMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theaterMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  Ancho estándar
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  Ampliar vista
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Recargar
            </button>

            <a
              href="https://app.powerbi.com/view?r=eyJrIjoiNWUxMGY2YmUtZWY5YS00MjY3LWE3ZDYtMjJjNDFjYjIxZjU3IiwidCI6Ijc0N2ViZmY1LTAwZGUtNDNmMS05NWFiLTMyZjgwNzdkOGVmNyJ9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Pantalla completa
            </a>
          </div>
        </div>

        {/* Central Power BI Frame */}
        <div className="w-full bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs">
          <div
            className={`w-full ${
              theaterMode
                ? 'h-[80vh] min-h-[580px]'
                : 'aspect-[600/373.5] min-h-[460px] max-h-[760px]'
            }`}
          >
            <iframe
              key={iframeKey}
              title="analista_conectarural_nuevo"
              width="600"
              height="373.5"
              src="https://app.powerbi.com/view?r=eyJrIjoiNWUxMGY2YmUtZWY5YS00MjY3LWE3ZDYtMjJjNDFjYjIxZjU3IiwidCI6Ijc0N2ViZmY1LTAwZGUtNDNmMS05NWFiLTMyZjgwNzdkOGVmNyJ9"
              frameBorder="0"
              allowFullScreen={true}
              className="w-full h-full border-0 block"
            />
          </div>
        </div>

        {/* Quiet Footer Strip under the Embed */}
        <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Usá las pestañas inferiores del informe para recorrer el tablero. Si tu navegador bloquea cookies de terceros, abrí «Pantalla completa».
          </span>
          <button
            type="button"
            onClick={onJumpToDictionary}
            className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            Explorar diccionario de datos
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
