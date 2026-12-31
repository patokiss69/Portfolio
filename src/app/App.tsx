import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { ProjectsGrouped } from './components/ProjectsGrouped';
import { BrandingGallery } from './components/BrandingGallery';
import { SocialMediaGallery } from './components/SocialMediaGallery';
import { AvailableForWork } from './components/AvailableForWork';
import { HowIWork } from './components/HowIWork';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FundsWinCaseStudy } from './components/FundsWinCaseStudy';
import { SkipLink } from './components/SkipLink';
import { LanguageProvider } from './hooks/useLanguage';

export default function App() {
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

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
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <SkipLink />
        <Navigation />
        <main id="main" tabIndex={-1}>
        <Hero
          onViewWork={() => scrollToSection('work')}
          onContact={() => scrollToSection('contact')}
        />
        <TrustSection />
        <ProjectsGrouped onOpenCaseStudy={() => setCaseStudyOpen(true)} />
        <BrandingGallery />
        <SocialMediaGallery />
        <AvailableForWork onContact={() => scrollToSection('contact')} />
        <HowIWork />
        <About />
        <Contact />
        </main>
        <Footer />

        {caseStudyOpen && (
          <FundsWinCaseStudy onClose={() => setCaseStudyOpen(false)} />
        )}
      </div>
    </LanguageProvider>
  );
}