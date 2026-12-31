import { useEffect, type SyntheticEvent } from 'react';
import { Mail, Linkedin, ExternalLink, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export function Contact() {
  const { t } = useLanguage();

  // Escape oculta los tooltips hasta que el puntero o el foco salgan
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      document
        .querySelectorAll('#contact a.group')
        .forEach((a) => a.setAttribute('data-tooltip-off', ''));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const restoreTooltip = (e: SyntheticEvent<HTMLElement>) =>
    e.currentTarget.removeAttribute('data-tooltip-off');

  return (
    <section id="contact" className="py-20 px-8 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-3xl mx-auto space-y-12">

          {/* Closing statement */}
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight">
              {t(
                'Construyamos mejores experiencias digitales.',
                "Let's build better digital experiences."
              )}
            </h2>
            <p className="text-base lg:text-lg text-neutral-500 leading-relaxed max-w-xl">
              {t(
                'Disponible para UX/UI, diseño de producto, sistemas de diseño y flujos de trabajo digitales con IA.',
                "I'm available for UX/UI, product design, design systems, and AI-enhanced digital workflows."
              )}
            </p>
          </div>

          {/* Primary CTA */}
          <div className="space-y-8">
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:patokiss2007@gmail.com"
                className="inline-flex items-center gap-3 px-8 py-4 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-all group text-base font-medium"
              >
                {t('Contactar', 'Get in Touch')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/5493426301582"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('¿Charlamos por WhatsApp?', 'Shall we chat on WhatsApp?')}
                onMouseLeave={restoreTooltip}
              onBlur={restoreTooltip}
              className="group relative self-center w-14 h-14 rounded-full border-2 border-neutral-900 text-neutral-900 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-all"
              >
                <MessageCircle className="w-7 h-7" />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 whitespace-nowrap rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[tooltip-off]:opacity-0!"
                >
                  {t('¿Charlamos por WhatsApp?', 'Shall we chat on WhatsApp?')}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-0 md:gap-y-2 pt-2">
              <a
                href="mailto:patokiss2007@gmail.com"
                className="inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                <Mail className="w-4 h-4" />
                patokiss2007@gmail.com
              </a>
              <a
                href="tel:+5493426301582"
                className="inline-flex items-center gap-2 min-h-11 md:min-h-0 text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +54 9 342 630-1582
              </a>
            </div>

            <p className="text-xs text-neutral-500">
              {t(
                'Responde habitualmente dentro de 24–48 horas.',
                'Typically responds within 24–48 hours.'
              )}
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4 pt-4 border-t border-neutral-100">
            <a
              href="https://www.linkedin.com/in/patriciofunes"
              target="_blank"
              rel="noopener noreferrer"
              onMouseLeave={restoreTooltip}
              onBlur={restoreTooltip}
              className="group relative w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all"
              aria-label={t('Ver mi perfil de LinkedIn', 'View my LinkedIn profile')}
            >
              <Linkedin className="w-5 h-5" />
              <span role="tooltip" className="pointer-events-none absolute bottom-full left-0 mb-3 whitespace-nowrap rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[tooltip-off]:opacity-0!">
                {t('Ver mi perfil de LinkedIn', 'View my LinkedIn profile')}
              </span>
            </a>
            <a
              href="https://ezink.com"
              target="_blank"
              rel="noopener noreferrer"
              onMouseLeave={restoreTooltip}
              onBlur={restoreTooltip}
              className="group relative w-12 h-12 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all"
              aria-label={t('Ver más trabajos en EZINK', 'More work on EZINK')}
            >
              <ExternalLink className="w-5 h-5" />
              <span role="tooltip" className="pointer-events-none absolute bottom-full left-0 mb-3 whitespace-nowrap rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-data-[tooltip-off]:opacity-0!">
                {t('Ver más trabajos en EZINK', 'More work on EZINK')}
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}