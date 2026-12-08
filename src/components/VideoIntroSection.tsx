import { ArrowDown } from 'lucide-react';
import { MODEL_META } from '../data/dictionaryData';

interface VideoIntroSectionProps {
  onJumpToDashboard: () => void;
}

export function VideoIntroSection({ onJumpToDashboard }: VideoIntroSectionProps) {
  return (
    <section
      id="video"
      className="pt-8 pb-12 lg:pt-10 lg:pb-16 border-b border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
              <span className="font-mono font-medium text-[#14532D]">{MODEL_META.title}</span>
              <span aria-hidden="true">·</span>
              <span>{MODEL_META.region}</span>
              <span aria-hidden="true">·</span>
              <span>Video introductorio</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Presentación de Rural Conecta
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Mirá el recorrido inicial antes de explorar el tablero interactivo de Power BI y el diccionario de datos.
            </p>
          </div>

          <button
            type="button"
            onClick={onJumpToDashboard}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            Ir al tablero
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="w-full bg-slate-950 border border-slate-200 rounded-lg overflow-hidden shadow-xs">
          <div className="w-full aspect-video max-h-[680px]">
            <iframe
              title="Video de presentación Rural Conecta"
              src="https://www.youtube.com/embed/dLyoIXZDzKw?rel=0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full border-0 block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
