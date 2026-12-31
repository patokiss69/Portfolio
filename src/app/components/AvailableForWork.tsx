import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

interface AvailableForWorkProps {
  onContact: () => void;
}

export function AvailableForWork({ onContact }: AvailableForWorkProps) {
  const { t } = useLanguage();

  const services = [
    { es: 'Diseño o rediseño de sitios web', en: 'Website design or redesign' },
    { es: 'Landing pages orientadas a conversión', en: 'Landing pages focused on conversion' },
    { es: 'Diseño UX/UI para aplicaciones web', en: 'UX/UI design for web applications' },
    { es: 'Interfaces de producto', en: 'Product interfaces' },
    { es: 'Modernización de interfaces desactualizadas', en: 'Modernization of outdated interfaces' },
    { es: 'Mejora de usabilidad y claridad', en: 'Improving usability and clarity' },
    { es: 'Flujos de diseño asistidos por IA para entregas más rápidas', en: 'AI-assisted design workflows for faster delivery' },
    { es: 'Soporte de diseño para equipos de desarrollo', en: 'Design support for development teams' },
    { es: 'Creación de presencia digital profesional', en: 'Creating professional digital presence' },
    { es: 'Trabajo freelance o por contrato continuo', en: 'Ongoing freelance or contract design work' },
  ];

  return (
    <section id="available" className="on-dark py-20 px-8 lg:px-16 bg-neutral-900 text-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-semibold">
              {t('Disponible para trabajo remoto', 'Available for Remote Work')}
            </h2>
            <p className="text-xl text-neutral-300 leading-relaxed">
              {t(
                'Ayudo a empresas a resolver desafíos reales de diseño digital, desde mejoras puntuales hasta proyectos completos.',
                'I help businesses solve practical digital design challenges, from quick improvements to full projects.'
              )}
            </p>
            <p className="text-base text-neutral-400 leading-relaxed">
              {t(
                'Actualmente disponible para proyectos remotos en todo el mundo.',
                'Currently available for remote projects worldwide.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-3xl mx-auto">
            <div className="md:col-span-2 mb-4">
              <p className="text-lg font-medium text-neutral-200">
                {t('Puedo ayudar con:', 'I can help with:')}
              </p>
            </div>
            {services.map((service, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-white mt-2.5 flex-shrink-0"></div>
                <p className="text-base text-neutral-300">
                  {t(service.es, service.en)}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <button
              onClick={onContact}
              className="px-8 py-4 bg-white text-neutral-900 rounded-full hover:bg-neutral-100 transition-all inline-flex items-center gap-2 group"
            >
              {t('Hablemos de tu proyecto', "Let's discuss your project")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
