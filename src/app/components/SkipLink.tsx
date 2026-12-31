import { useLanguage } from '../hooks/useLanguage';

export function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-neutral-900 focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
    >
      {t('Saltar al contenido', 'Skip to content')}
    </a>
  );
}
