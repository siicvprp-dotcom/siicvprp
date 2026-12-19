import { useEffect, useState } from 'react';
import { Language, PageId } from './config/siteConfig';
import { TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ClassesPage } from './pages/ClassesPage';
import { CounsellingPage } from './pages/CounsellingPage';
import { KushakarniPage } from './pages/KushakarniPage';

const LANGUAGE_STORAGE_KEY = 'siicvprp_preferred_language';
const VALID_PAGES: PageId[] = ['home', 'classes', 'counselling', 'kushakarni'];

function parsePageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#/, '').toLowerCase() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'bn' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage access issues in restricted contexts
  }
  return 'en';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parsePageFromHash());
  const [language, setLanguage] = useState<Language>(() => getInitialLanguage());

  const t = TRANSLATIONS[language];

  // Sync hash routing for static GitHub Pages compatibility
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parsePageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist language choice and update <html lang> + document title
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.titles[currentPage];
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access issues
    }
  }, [language, currentPage, t]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const floatingMessage =
    currentPage === 'counselling'
      ? t.counselling.whatsAppMessage
      : currentPage === 'kushakarni'
      ? t.kushakarni.enquireWhatsAppMessage
      : t.common.whatsappGeneralMessage;

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
      />

      <main className="flex-1 w-full">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} t={t} />}
        {currentPage === 'classes' && <ClassesPage t={t} />}
        {currentPage === 'counselling' && <CounsellingPage t={t} />}
        {currentPage === 'kushakarni' && <KushakarniPage t={t} />}
      </main>

      <Footer onNavigate={handleNavigate} t={t} />
      <FloatingWhatsApp t={t} message={floatingMessage} />
    </div>
  );
}
