import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (es: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Time zones of Spanish-speaking countries: the site opens in Spanish there, in English elsewhere
const SPANISH_ZONES = /^(America\/(Argentina\/.+|Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Rosario|Montevideo|Asuncion|Santiago|Punta_Arenas|Coyhaique|Lima|Bogota|Guayaquil|Caracas|La_Paz|Panama|Costa_Rica|Managua|Tegucigalpa|El_Salvador|Guatemala|Havana|Santo_Domingo|Puerto_Rico|Mexico_City|Cancun|Merida|Monterrey|Matamoros|Mazatlan|Chihuahua|Ciudad_Juarez|Ojinaga|Hermosillo|Tijuana|Bahia_Banderas)|Pacific\/(Easter|Galapagos)|Europe\/Madrid|Atlantic\/Canary|Africa\/(Ceuta|Malabo))$/;

function getRegionLanguage(): Language {
  return SPANISH_ZONES.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? 'es' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getRegionLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (es: string, en: string) => {
    return language === 'es' ? es : en;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
