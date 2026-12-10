import { useCallback, useEffect, useState } from 'react';
import { buildWhatsAppUrl, type Protocol } from './data/studioData';
import { AccordionSection } from './components/AccordionSection';
import { Footer } from './components/Footer';
import { WhatsAppIcon } from './components/HallmarkMarks';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroAndGallerySection } from './components/IntroAndGallerySection';
import { ProtocolDetailModal } from './components/ProtocolDetailModal';
import { ProtocolsSection } from './components/ProtocolsSection';
import { TestimonialsAndClosing } from './components/TestimonialsAndClosing';
import { TransformationShowcase } from './components/TransformationShowcase';

export default function App() {
  const [activeProtocol, setActiveProtocol] = useState<Protocol | null>(null);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingCta(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigateSection = useCallback((href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Olá Kassy! Visitei seu site e gostaria de agendar meu horário no estúdio.'
  );

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#262220] focus:text-[#FAF8F5] focus:text-[13px] focus:font-medium focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      <div className="min-h-screen w-full flex flex-col bg-paper-grain text-[#262220] overflow-x-clip">
        <Header onNavigateSection={handleNavigateSection} />

        <main id="conteudo-principal" className="flex-1">
          {/* 1. Hero + 2. Faixa de Prova Rápida */}
          <HeroSection />

          {/* 3. Serviços */}
          <ProtocolsSection onViewProtocol={setActiveProtocol} />

          {/* 4. Antes e Depois */}
          <TransformationShowcase />

          {/* 5. Como funciona + 6. Sobre Kassy Araújo */}
          <IntroAndGallerySection />

          {/* 7. Depoimentos com nome e foto */}
          <TestimonialsAndClosing />

          {/* 8. FAQ */}
          <AccordionSection />
        </main>

        {/* 9. Localização / Horários com mapa e CTA final + 10. Rodapé */}
        <Footer onNavigateSection={handleNavigateSection} />
      </div>

      {/* Botão Flutuante do WhatsApp: sempre acessível no mobile; no desktop surge após a dobra inicial para evitar repetição com o cabeçalho */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar pelo WhatsApp com Kassy Araújo (+55 81 98773-5295)"
        title="Agendar pelo WhatsApp"
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-5 sm:right-5 z-50 flex items-center justify-center gap-2.5 w-14 h-14 md:w-auto md:h-12 md:px-4 rounded-full bg-[#1B7F46] hover:bg-[#156939] active:scale-95 text-[#FFFFFF] shadow-[0_12px_28px_-6px_rgba(27,127,70,0.55)] ring-2 ring-[#FAF8F5]/85 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B7F46] ${
          showFloatingCta
            ? 'sm:opacity-100 sm:translate-y-0 sm:pointer-events-auto'
            : 'sm:opacity-0 sm:translate-y-3 sm:pointer-events-none'
        }`}
      >
        <WhatsAppIcon className="w-6 h-6 md:w-5 md:h-5 shrink-0" />
        <span className="hidden md:inline text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0">
          Agendar pelo WhatsApp
        </span>
      </a>

      <ProtocolDetailModal
        protocol={activeProtocol}
        onClose={() => setActiveProtocol(null)}
      />
    </>
  );
}
