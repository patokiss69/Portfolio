import { useState, useEffect } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Languages, Menu, X } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      document.querySelector<HTMLElement>('nav button[aria-expanded]')?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        menuOpen
          ? 'bg-white border-b border-neutral-200'
          : isScrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-neutral-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection('home')}
            className="w-12 h-12 rounded-full bg-neutral-900 text-white flex items-center justify-center text-lg font-bold hover:bg-neutral-800 transition-all"
          >
            PF
          </button>

          <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="md:hidden flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-full hover:bg-neutral-100 transition-colors text-sm"
          >
            <Languages className="w-4 h-4" />
            {language === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-neutral-300"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('work')}
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              {t('Proyectos', 'Projects')}
            </button>
            <button
              onClick={() => scrollToSection('available')}
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              {t('Disponibilidad', 'Availability')}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              {t('Acerca', 'About')}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2 bg-neutral-900 text-white text-sm rounded-full hover:bg-neutral-800 transition-colors"
            >
              {t('Contacto', 'Contact')}
            </button>
            <button
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-full hover:bg-neutral-100 transition-colors text-sm"
            >
              <Languages className="w-4 h-4" />
              {language === 'es' ? 'EN' : 'ES'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden flex flex-col pb-4">
            {[['work', t('Proyectos', 'Projects')], ['available', t('Disponibilidad', 'Availability')], ['about', t('Acerca', 'About')], ['contact', t('Contacto', 'Contact')]].map(([id, label]) => (
              <button
                key={id}
                onClick={() => { setMenuOpen(false); scrollToSection(id); }}
                className="py-3 text-left text-base text-neutral-700"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}