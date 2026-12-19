import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageId, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationContent;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'hi', label: 'हिन्दी' },
];

export function Header({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  t,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const navItems: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'classes', label: t.nav.classes },
    { id: 'counselling', label: t.nav.counselling },
    { id: 'kushakarni', label: t.nav.kushakarni },
  ];

  const handleLinkClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-gold-antique/35 shadow-[0_1px_12px_rgba(23,63,70,0.05)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Institutional Logo & Short Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          aria-label={SITE_CONFIG.fullName}
        >
          <span className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white flex items-center justify-center shrink-0 overflow-hidden ring-1 ring-gold-antique/40">
            <img
              src={SITE_CONFIG.assets.logo}
              alt="SIICVPRP Official Logo"
              className="w-full h-full object-contain p-0.5"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display text-lg md:text-xl font-bold tracking-[0.04em] text-peacock-deep group-hover:text-peacock transition-colors whitespace-nowrap shrink-0">
            {SITE_CONFIG.shortName}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links (4 main pages) */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-peacock-deep'
                    : 'text-charcoal/80 hover:text-peacock'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-gold-antique transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector (EN | বাংলা | हिन्दी) + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="hidden sm:flex items-center text-xs md:text-sm font-bold text-charcoal/70 border border-gold-antique/35 rounded-md bg-ivory/60 px-1.5 py-1"
            role="group"
            aria-label={t.nav.languageLabel}
          >
            {LANGUAGES.map((lang, index) => (
              <span key={lang.code} className="flex items-center">
                {index > 0 && (
                  <span
                    className="mx-1 text-gold-antique/60 select-none font-normal"
                    aria-hidden="true"
                  >
                    |
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-pressed={language === lang.code}
                  className={`px-2 py-1 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === lang.code
                      ? 'bg-peacock text-white'
                      : 'text-teal-dark hover:text-peacock hover:bg-blue-grey/60'
                  }`}
                  lang={lang.code}
                >
                  {lang.label}
                </button>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-teal-dark hover:bg-blue-grey transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-gold-antique/25 bg-white px-4 pt-3 pb-5 shadow-md"
        >
          <nav className="flex flex-col divide-y divide-blue-grey" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 px-2 text-base font-bold transition-colors flex items-center justify-between ${
                    isActive ? 'text-peacock-deep' : 'text-charcoal hover:text-peacock'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-antique" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Language Selector */}
          <div className="sm:hidden mt-4 pt-4 border-t border-gold-antique/25">
            <div
              className="grid grid-cols-3 gap-2"
              role="group"
              aria-label={t.nav.languageLabel}
            >
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-pressed={language === lang.code}
                  lang={lang.code}
                  className={`min-h-[44px] rounded-md text-sm font-bold border transition-colors cursor-pointer ${
                    language === lang.code
                      ? 'bg-peacock border-peacock text-white'
                      : 'bg-ivory border-gold-antique/40 text-teal-dark hover:bg-blue-grey'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
