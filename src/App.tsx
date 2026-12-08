import { useEffect, useState } from 'react';
import { DataDictionarySection, type DictTab } from './components/DataDictionarySection';
import { Navbar, type NavTarget } from './components/Navbar';
import { PowerBiShowcase } from './components/PowerBiShowcase';
import { VideoIntroSection } from './components/VideoIntroSection';
import { MODEL_META } from './data/dictionaryData';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTarget>('video');
  const [dictTab, setDictTab] = useState<DictTab>('resumen');

  useEffect(() => {
    const videoEl = document.getElementById('video');
    const tableroEl = document.getElementById('tablero');
    const dictEl = document.getElementById('diccionario');
    const elements = [videoEl, tableroEl, dictEl].filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId === 'video') {
          setActiveNav('video');
        } else if (topId === 'tablero') {
          setActiveNav('tablero');
        } else if (topId === 'diccionario') {
          setActiveNav((prev) =>
            prev === 'video' || prev === 'tablero' ? 'diccionario' : prev
          );
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (target: NavTarget) => {
    setActiveNav(target);

    if (target === 'video') {
      document.getElementById('video')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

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
        <VideoIntroSection onJumpToDashboard={() => handleNavigate('tablero')} />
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
            <span>
              Por Diego J. Andrada para Diplomatura en Innovación y Calidad en la Administración Pública
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
