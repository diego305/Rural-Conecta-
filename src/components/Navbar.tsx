import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MODEL_META } from '../data/dictionaryData';

export type NavTarget = 'tablero' | 'diccionario' | 'medidas' | 'relaciones';

interface NavbarProps {
  activeNav: NavTarget;
  onNavigate: (target: NavTarget) => void;
}

const NAV_LINKS: { id: NavTarget; label: string }[] = [
  { id: 'tablero', label: 'Tablero' },
  { id: 'diccionario', label: 'Diccionario' },
  { id: 'medidas', label: 'Medidas DAX' },
  { id: 'relaciones', label: 'Relaciones' },
];

export function Navbar({ activeNav, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target: NavTarget) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        <a
          href="#tablero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('tablero');
          }}
          className="font-serif text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Rural Conecta
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id === 'tablero' ? 'tablero' : 'diccionario'}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'text-[#14532D] border-[#14532D]'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={MODEL_META.pdfDictionaryPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
          >
            Descargar PDF
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className={`block w-full text-left px-3 py-3 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                activeNav === link.id
                  ? 'bg-[#14532D]/10 text-[#14532D]'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={MODEL_META.pdfDictionaryPath}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#14532D] rounded-md hover:bg-[#166534] transition-colors"
          >
            Descargar PDF
          </a>
        </div>
      )}
    </header>
  );
}
