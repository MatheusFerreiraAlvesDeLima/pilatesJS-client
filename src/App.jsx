import React, { lazy, Suspense, useEffect, useState } from 'react';

// COMPONENTES CRÍTICOS (CARREGAMENTO IMEDIATO)
import { HeroSection } from './components/HeroSection';
import { HeroSectionMobile } from './components/HeroSectionMobile';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

// COMPONENTES NÃO CRÍTICOS (LAZY LOADING)
const AboutSection = lazy(() => import('./components/AboutSection'));
const BenefitsSection = lazy(() => import('./components/BenefitsSection'));
const StudioSection = lazy(() => import('./components/StudioSection'));
const ModalitiesSection = lazy(() => import('./components/ModalitiesSection'));
const FisioterapiaSection = lazy(() => import('./components/FisioterapiaSection'));
const InstructorSection = lazy(() => import('./components/InstructorSection'));
const SpaSection = lazy(() => import('./components/SpaSection'));
const EquipmentSectionDesktop = lazy(() => import('./components/EquipmentSectionDesktop'));
const EquipmentSectionMobile = lazy(() => import('./components/EquipmentSectionMobile'));
const ContactSection = lazy(() => import('./components/ContactSection'));

// COMPONENTE DE LOADING
const SectionLoader = () => (
  <div className="w-full py-12 flex justify-center items-center">
    <div className="w-8 h-8 border-2 border-[#1F6B52] border-t-transparent rounded-full animate-spin" />
  </div>
);

// COMPONENTE DE SCROLL PROGRESS
const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C6A75E] to-[#1F6B52] z-50"
      style={{ width: `${scrollProgress}%` }}
    />
  );
};

// COMPONENTE BACK TO TOP
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 500);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-24 right-6 z-40 bg-[#1F6B52] hover:bg-[#2E7D63] text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      aria-label="Voltar ao topo"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
};

// COMPONENTE PRINCIPAL
function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    setIsLoaded(true);
    
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Header />
      
      {isLoaded && (isMobile ? <HeroSectionMobile /> : <HeroSection />)}

      <Suspense fallback={<SectionLoader />}>
        <AboutSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <BenefitsSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <StudioSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ModalitiesSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <FisioterapiaSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <InstructorSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <SpaSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        {isMobile ? <EquipmentSectionMobile /> : <EquipmentSectionDesktop />}
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ContactSection />
      </Suspense>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}

export default App;