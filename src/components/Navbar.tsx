import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { LegalPageId } from '../data/legalData';
import { JinSonicLogo } from './JinSonicLogo';

export type NavTab = 'download' | 'install' | 'features' | 'legal';

interface NavbarProps {
  activeNav: NavTab;
  onSelectNav: (nav: NavTab) => void;
  onOpenLegal: (page: LegalPageId) => void;
}

export function Navbar({ activeNav, onSelectNav, onOpenLegal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (nav: NavTab) => {
    onSelectNav(nav);
    setMobileMenuOpen(false);
    if (nav === 'download') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (nav === 'install') {
      document.getElementById('install-steps')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (nav === 'features') {
      document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (nav === 'legal') {
      onOpenLegal('legal');
    }
  };

  return (
    <header className="relative z-30 w-full">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4 sm:px-10 lg:px-12">
        <a
          href="#top"
          aria-label="Jin Sonic"
          className="gpu-layer inline-flex items-center shrink-0 hover:scale-[1.03] hover:opacity-95 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <JinSonicLogo className="h-[34px] sm:h-[38px] w-auto" />
        </a>

        {/* Desktop navigation — real section & legal links only */}
        <div className="hidden md:flex items-center">
          <nav aria-label="Primary navigation" className="flex items-center gap-7 text-[13.5px] font-medium">
            <button
              type="button"
              onClick={() => handleNavClick('download')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-0.5 ${
                activeNav === 'download'
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-[#c9d3df] hover:text-white'
              }`}
            >
              Download
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('install')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-0.5 ${
                activeNav === 'install'
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-[#c9d3df] hover:text-white'
              }`}
            >
              Install Guide
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('features')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-0.5 ${
                activeNav === 'features'
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-[#c9d3df] hover:text-white'
              }`}
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('legal')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors pb-0.5 ${
                activeNav === 'legal'
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-[#c9d3df] hover:text-white'
              }`}
            >
              Legal
            </button>
          </nav>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0b0b0e]/95 px-6 py-4">
          <div className="flex flex-col gap-2 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleNavClick('download')}
              className="text-left py-2 font-semibold text-white cursor-pointer"
            >
              Download
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('install')}
              className="text-left py-2 text-[#d0dae5] hover:text-white cursor-pointer"
            >
              Install Guide
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('features')}
              className="text-left py-2 text-[#d0dae5] hover:text-white cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('legal')}
              className="text-left py-2 text-[#d0dae5] hover:text-white cursor-pointer"
            >
              Legal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
