import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#stack', label: 'Stack' },
  { href: '#certificacoes', label: 'Certificações' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#EEEEEE]/92 backdrop-blur-md border-b border-[#715E5B]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-[#26619C] text-[#EEEEEE] flex items-center justify-center font-bold text-sm tracking-tight shadow-sm group-hover:bg-[#3D3D3D] transition-colors">
            {PROFILE.initials}
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-[#3D3D3D] text-sm sm:text-base tracking-tight">
              {PROFILE.brandName}
            </span>
            <span className="block text-xs text-[#715E5B] font-mono">
              {PROFILE.githubUsername}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3D3D3D]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#26619C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contato"
            className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-[#26619C] text-[#EEEEEE] text-sm font-semibold hover:bg-[#1E4F80] transition-colors shadow-sm"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-lg border border-[#715E5B]/30 bg-white text-[#3D3D3D] hover:border-[#26619C] hover:text-[#26619C] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="md:hidden border-t border-[#715E5B]/20 bg-[#EEEEEE] px-4 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#3D3D3D] hover:bg-white hover:text-[#26619C] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="block text-center px-4 py-2.5 rounded-lg bg-[#26619C] text-[#EEEEEE] text-sm font-semibold hover:bg-[#1E4F80] transition-colors"
          >
            Contato
          </a>
        </nav>
      )}
    </header>
  );
}
