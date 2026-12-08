import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { DataDictionarySection, type DictTab } from './components/DataDictionarySection';
import { Navbar, type NavTarget } from './components/Navbar';
import { PowerBiShowcase } from './components/PowerBiShowcase';
import { MODEL_META } from './data/dictionaryData';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTarget>('tablero');
  const [dictTab, setDictTab] = useState<DictTab>('resumen');

  useEffect(() => {
    const tableroEl = document.getElementById('tablero');
    const dictEl = document.getElementById('diccionario');
    const elements = [tableroEl, dictEl].filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId === 'tablero') {
          setActiveNav('tablero');
        } else if (topId === 'diccionario') {
          setActiveNav((prev) => (prev === 'tablero' ? 'diccionario' : prev));
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (target: NavTarget) => {
    setActiveNav(target);

    if (target === 'tablero') {
      document.getElementById('tablero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (target === 'medidas') {
      setDictTab('medidas');
    } else if (target === 'relaciones') {
      setDictTab('relaciones');
    } else if (dictTab === 'medidas' || dictTab === 'relaciones') {
      setDictTab('resumen');
    }

    document.getElementById('diccionario')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTabChange = (tab: DictTab) => {
    setDictTab(tab);
    if (tab === 'medidas') {
      setActiveNav('medidas');
    } else if (tab === 'relaciones') {
      setActiveNav('relaciones');
    } else {
      setActiveNav('diccionario');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <Navbar activeNav={activeNav} onNavigate={handleNavigate} />

      <main className="flex-1">
        <PowerBiShowcase onJumpToDictionary={() => handleNavigate('diccionario')} />
        <DataDictionarySection activeTab={dictTab} onTabChange={handleTabChange} />
      </main>

      <footer className="border-t border-slate-200 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-serif font-semibold text-slate-900 text-sm">
              {MODEL_META.title}
            </span>
            <span aria-hidden="true">·</span>
            <span>{MODEL_META.region}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{MODEL_META.modelName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Verificado {MODEL_META.observedDate}</span>
          </div>

          <a
            href={MODEL_META.pdfDictionaryPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            Diccionario de datos (PDF)
          </a>
        </div>
      </footer>
    </div>
  );
}
