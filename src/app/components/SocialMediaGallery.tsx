import { useLanguage } from '../hooks/useLanguage';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function SocialMediaGallery() {
  const { t } = useLanguage();

  const socialMediaImages = [
    '/Portfolio/assets/pf/r-varios.jpg',
    '/Portfolio/assets/pf/r-tour.jpg',
    '/Portfolio/assets/pf/r-monacal.jpg'
  ];

  const socialAlts = [
    t('Piezas para redes: saludo del Día de la Madre, noticia de 30 Días de Noticias, testimonio de una clienta y show de Chamarras Negras', 'Social posts: Mother\'s Day greeting, 30 Días de Noticias news item, customer testimonial and a Chamarras Negras concert'),
    t('Piezas para redes de Tour con Amigos: viajes a Villa Carlos Paz, Capital Federal y Temaikèn, Buenos Aires y Granja Los Juanes', 'Tour con Amigos social posts: trips to Villa Carlos Paz, Buenos Aires and Temaikèn, and Granja Los Juanes'),
    t('Piezas para redes de Monacal: mermelada de arándano, tradición y saludo de Pascua', 'Monacal social posts: blueberry jam, tradition and Easter greeting')
  ];

  return (
    <section className="py-20 px-8 lg:px-16 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-12">
          <p className="text-sm uppercase text-neutral-500 mb-4">
            {t('Marketing Digital', 'Digital Marketing')}
          </p>
          <h2 className="text-4xl lg:text-5xl font-semibold">
            {t('Diseño de Redes Sociales', 'Social Media Design')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {socialMediaImages.map((image, index) => (
            <div
              key={index}
              className="group aspect-square overflow-hidden rounded-2xl bg-neutral-50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <ImageWithFallback
                src={image}
                alt={socialAlts[index]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}