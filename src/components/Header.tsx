import { useState } from 'react';
import { Lock, Menu, ShieldCheck, X } from 'lucide-react';
import { InstitutionSettings, PortalView } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  settings: InstitutionSettings;
  currentView: PortalView;
  isManagerUnlocked: boolean;
  onNavigate: (view: PortalView) => void;
  onOpenLogin: () => void;
  onOpenAdmissions: () => void;
}

export function Header({
  settings,
  currentView,
  isManagerUnlocked,
  onNavigate,
  onOpenLogin,
  onOpenAdmissions,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: PortalView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer border-b-2 ${
      active
        ? 'text-[#0F2942] border-[#D4AF37]'
        : 'text-slate-600 border-transparent hover:text-[#0F2942] hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Dynamic Brand Logo + Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 min-w-0 shrink-0 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A5F] rounded-lg"
        >
          <BrandLogo
            customLogoUrl={settings.customLogoUrl}
            alt={`${settings.name} logo`}
            size="sm"
          />
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-[#0F2942] whitespace-nowrap truncate max-w-[200px] sm:max-w-none group-hover:text-[#0D7A5F] transition-colors">
            {settings.name}
          </span>
        </button>

        {/* Zone 2: Primary navigation links (single-line) */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={navLinkClass(currentView === 'home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('school')}
            className={navLinkClass(currentView === 'school')}
          >
            School System
          </button>
          <button
            type="button"
            onClick={() => handleNav('academy')}
            className={navLinkClass(currentView === 'academy')}
          >
            Academy System
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdmissions();
            }}
            className="text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b-2 border-transparent text-[#0D7A5F] hover:text-[#095E49] hover:border-[#0D7A5F] transition-colors cursor-pointer"
          >
            Admissions
          </button>
        </nav>

        {/* Zone 3: Manager Login / Panel Button + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {isManagerUnlocked ? (
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                currentView === 'admin'
                  ? 'bg-[#0D7A5F] text-white'
                  : 'bg-[#0F2942] text-white hover:bg-[#193C5F]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Manager Panel
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#0F2942] border border-slate-200 hover:border-[#0F2942]/40 hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-slate-500" />
              Manager Login
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden h-10 w-10 flex items-center justify-center rounded-lg text-[#0F2942] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentView === 'home'
                ? 'bg-slate-100 text-[#0F2942]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('school')}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentView === 'school'
                ? 'bg-slate-100 text-[#0F2942]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            AL-FALAH School System
          </button>
          <button
            type="button"
            onClick={() => handleNav('academy')}
            className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              currentView === 'academy'
                ? 'bg-slate-100 text-[#0F2942]'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            AL-FALAH Academy System
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdmissions();
            }}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0D7A5F] hover:bg-emerald-50"
          >
            Apply / Admission Inquiry
          </button>
          <div className="pt-2 mt-2 border-t border-slate-100">
            {isManagerUnlocked ? (
              <button
                type="button"
                onClick={() => handleNav('admin')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0F2942] text-white"
              >
                <ShieldCheck className="h-4 w-4" />
                Open Manager Panel
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-300 text-[#0F2942]"
              >
                <Lock className="h-4 w-4 text-slate-500" />
                Principal / Manager Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
