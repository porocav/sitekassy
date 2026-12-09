import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, NAV_LINKS } from '../data/studioData';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './HallmarkMarks';

interface HeaderProps {
  onNavigateSection: (href: string) => void;
}

export function Header({ onNavigateSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const trackedIds = ['servicos', 'resultados', 'como-funciona', 'sobre', 'duvidas'];

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      if (y < 260) {
        setActiveHref('');
        return;
      }

      const probe = y + 180;
      let current = '';
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(href);
  };

  const whatsAppUrl = buildWhatsAppUrl(
    'Olá Kassy! Visitei seu site e gostaria de agendar meu horário no estúdio.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4D9D2] py-0'
          : 'bg-transparent border-b border-transparent pt-3 sm:pt-5'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-8 transition-all duration-300 ${
          isScrolled
            ? 'max-w-[1260px] px-5 sm:px-8 h-16'
            : 'max-w-[1320px] px-7 sm:px-12 h-16'
        }`}
      >
        {/* Zone 1: Brand mark */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, '#inicio')}
          aria-label="Kassy Araújo — Início"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
        >
          <BrandLogo
            variant={isScrolled ? 'light' : 'dark'}
            size="sm"
            className="h-[38px] sm:h-[46px] w-auto"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className={`hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-normal tracking-[0.02em] transition-colors ${
            isScrolled ? 'text-[#5F5651]' : 'text-[#FAF8F5]/92'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = isScrolled && activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-[#262220] font-medium after:scale-x-100 after:bg-[#7D5550]'
                    : isScrolled
                      ? 'after:scale-x-0 hover:after:scale-x-100 hover:text-[#262220] after:bg-[#7D5550]'
                      : 'after:scale-x-0 hover:after:scale-x-100 hover:text-[#FFFFFF] after:bg-[#FFFFFF]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary WhatsApp CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`atelier-cta hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-[12.5px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 ${
              isScrolled
                ? 'bg-[#7D5550] text-[#FFFFFF] hover:bg-[#5F483F]'
                : 'border border-[#FFFFFF]/55 bg-[#262220]/30 backdrop-blur-xs text-[#FFFFFF] hover:bg-[#7D5550] hover:border-[#7D5550]'
            }`}
          >
            <span>Agendar pelo WhatsApp</span>
            <span className="w-6 h-6 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
              <ArrowRight
                className="atelier-cta-icon w-3.5 h-3.5 stroke-[1.8]"
                aria-hidden="true"
              />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
              isScrolled
                ? 'text-[#262220] hover:bg-[#F2ECE7]'
                : 'text-[#FFFFFF] bg-[#262220]/34 backdrop-blur-xs'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.6]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.6]" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden transition-opacity duration-300 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-full w-full bg-[#9A706A] origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-16 bg-[#262220]/25 backdrop-blur-[1px] -z-10"
          />
          <div className="md:hidden mx-3 mt-2 rounded-[18px] bg-[#FAF8F5] border border-[#E4D9D2] px-6 py-5 shadow-editorial-lg">
            <nav aria-label="Menu móvel" className="flex flex-col divide-y divide-[#E4D9D2]/80">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`py-3.5 text-[15px] flex items-center justify-between transition-colors ${
                      isActive
                        ? 'text-[#7D5550] font-medium'
                        : 'text-[#262220] hover:text-[#7D5550]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-5 h-px bg-[#7D5550]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="atelier-cta w-full flex items-center justify-between pl-5 pr-2 py-2.5 rounded-full bg-[#7D5550] hover:bg-[#5F483F] text-[#FFFFFF] text-[13.5px] font-medium"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Agendar pelo WhatsApp</span>
                </span>
                <span className="w-7 h-7 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
                  <ArrowRight
                    className="atelier-cta-icon w-3.5 h-3.5 stroke-[1.8]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
