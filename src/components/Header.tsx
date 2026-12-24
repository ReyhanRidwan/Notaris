import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS, OFFICE_IDENTITY } from '../data/officeData';
import { OfficeLogo } from './OfficeLogo';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DED2] bg-[#FCFBF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:h-20 sm:px-8">
        <a
          href="#beranda"
          className="flex min-w-0 items-center gap-3 text-[#171614] transition-opacity duration-150 hover:opacity-80"
        >
          <OfficeLogo size="sm" />
          <span className="truncate whitespace-nowrap font-serif text-lg font-medium tracking-[0.01em] sm:text-xl">
            {OFFICE_IDENTITY.officeTitle}
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-sm font-normal tracking-[0.02em] text-[#524E46] transition-colors duration-150 hover:border-[#8B6B2E] hover:text-[#171614]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="navigasi-seluler"
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#E4DED2] text-[#171614] transition-colors duration-150 hover:border-[#8B6B2E] hover:text-[#8B6B2E] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="navigasi-seluler"
          aria-label="Navigasi seluler"
          className="border-t border-[#E4DED2] bg-[#FCFBF8] px-5 py-3 md:hidden"
        >
          <ul className="divide-y divide-[#E4DED2]/70">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center text-[15px] text-[#171614] transition-colors duration-150 hover:text-[#8B6B2E]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
