import {
  ArrowRight,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  NAV_LINKS,
  STUDIO_INFO,
} from '../data/studioData';
import { BrandLogo } from './BrandLogo';
import { KassyArchMark, WhatsAppIcon } from './HallmarkMarks';

interface FooterProps {
  onNavigateSection: (href: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigateSection(href);
  };

  const finalWhatsAppUrl = buildWhatsAppUrl(
    'Olá Kassy! Quero garantir meu horário no estúdio. Quais são as próximas datas disponíveis?'
  );

  const telHref = `tel:+${STUDIO_INFO.whatsappDigits}`;

  return (
    <>
      {/* 9. Localização, Horários com Mapa & CTA Final "Garanta seu horário" */}
      <section
        id="localizacao"
        className="py-16 sm:py-24 bg-paper-grain scroll-mt-16"
      >
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Mapa emoldurado em alta legibilidade */}
            <div className="lg:col-span-6 rounded-[20px] overflow-hidden border border-[#E4D9D2] bg-[#F2ECE7] min-h-[320px] sm:min-h-[400px] flex flex-col">
              <div className="relative flex-1 min-h-[280px]">
                <iframe
                  title="Mapa de localização do estúdio Kassy Araújo nos Jardins, São Paulo"
                  src="https://www.google.com/maps?q=Av.+Rep%C3%BAblica+do+L%C3%ADbano,+1420,+Jardins,+S%C3%A3o+Paulo&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[290px] border-0 grayscale-[18%] sepia-[12%] contrast-[0.96]"
                />
              </div>
              <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E4D9D2] flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
                <span className="inline-flex items-center gap-2 text-[#262220]">
                  <MapPin className="w-4 h-4 text-[#7D5550] shrink-0" aria-hidden="true" />
                  <span>
                    {STUDIO_INFO.addressLine1} · {STUDIO_INFO.addressLine2}
                  </span>
                </span>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#7D5550] hover:text-[#262220] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Horários & Convite Final para Agendamento */}
            <div className="lg:col-span-6 rounded-[20px] bg-[#F2ECE7] border border-[#E4D9D2] p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <KassyArchMark className="w-10 h-2 text-[#9A706A]" />
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550]">
                    Visite o estúdio · Hora marcada
                  </p>
                </div>
                <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2rem,3.4vw,2.85rem)]">
                  Um momento reservado{' '}
                  <span className="italic text-[#7D5550]">só para você</span>
                </h2>
                <p className="mt-3 text-[14px] leading-[1.68] font-light text-[#5F5651]">
                  {STUDIO_INFO.guaranteeNote}
                </p>

                {/* Horários */}
                <div className="mt-7 pt-6 border-t border-[#E4D9D2] space-y-3">
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#7D5550] font-medium">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Horários de funcionamento</span>
                  </p>
                  <dl className="divide-y divide-[#E4D9D2]/80 text-[13.5px]">
                    {STUDIO_INFO.hours.map((item) => (
                      <div
                        key={item.day}
                        className="py-2.5 flex items-center justify-between gap-4"
                      >
                        <dt className="text-[#5F5651]">{item.day}</dt>
                        <dd className="font-medium text-[#262220] tabular-nums">
                          {item.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <a
                  href={finalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-cta inline-flex items-center justify-between sm:justify-start gap-3 pl-6 pr-2 py-2 rounded-full bg-[#7D5550] hover:bg-[#5F483F] text-[#FFFFFF] text-[13px] font-medium whitespace-nowrap shrink-0 shadow-sm"
                >
                  <span>Garanta seu horário</span>
                  <span className="w-7 h-7 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
                    <ArrowRight
                      className="atelier-cta-icon w-3.5 h-3.5 stroke-[1.8]"
                      aria-hidden="true"
                    />
                  </span>
                </a>

                <span className="text-[12.5px] text-[#5F5651] tabular-nums">
                  WhatsApp: {STUDIO_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Rodapé: Instagram, WhatsApp, endereço e assinatura */}
      <footer className="bg-[#262220] text-[#FAF8F5] py-12 sm:py-14">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF8F5]/14 items-start">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo variant="dark" size="md" className="h-[44px] w-auto" />
              <p className="text-[13.5px] leading-[1.68] font-light text-[#E6DBD4]/90 max-w-sm">
                Design de sobrancelhas, henna suave, Brow Lamination e cuidados faciais com
                visagismo personalizado e biossegurança clínica.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={finalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agendar pelo WhatsApp (+55 81 98773-5295)"
                  className="w-10 h-10 rounded-full border border-[#FAF8F5]/30 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#262220] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram oficial @kassy_araujodesigner"
                  className="w-10 h-10 rounded-full border border-[#FAF8F5]/30 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#262220] transition-colors"
                >
                  <Instagram className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  aria-label="Enviar e-mail para Kassy Araújo"
                  className="w-10 h-10 rounded-full border border-[#FAF8F5]/30 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#262220] transition-colors"
                >
                  <Mail className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </a>
                <a
                  href={telHref}
                  aria-label="Ligar para o estúdio"
                  className="w-10 h-10 rounded-full border border-[#FAF8F5]/30 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#262220] transition-colors"
                >
                  <Phone className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#E6D2CE] mb-3">
                Navegação
              </p>
              <ul className="space-y-2 text-[13.5px]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="text-[#FAF8F5]/85 hover:text-[#FFFFFF] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#localizacao"
                    onClick={(e) => handleNav(e, '#localizacao')}
                    className="text-[#FAF8F5]/85 hover:text-[#FFFFFF] transition-colors"
                  >
                    Localização e horários
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-[13.5px]">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#E6D2CE] mb-3">
                Contato &amp; Endereço
              </p>
              <p className="text-[#FAF8F5]">{STUDIO_INFO.addressLine1}</p>
              <p className="text-[#E6DBD4]/88">{STUDIO_INFO.addressLine2}</p>
              <div className="pt-2 space-y-2">
                <a
                  href={finalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${STUDIO_INFO.phoneDisplay}`}
                  className="flex items-center gap-2 w-fit text-[#F2E6E2] hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{STUDIO_INFO.phoneDisplay} ↗</span>
                </a>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${STUDIO_INFO.instagram}`}
                  className="flex items-center gap-2 w-fit text-[#F2E6E2] hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
                >
                  <Instagram className="w-4 h-4 stroke-[1.6] shrink-0" aria-hidden="true" />
                  <span>{STUDIO_INFO.instagram} ↗</span>
                </a>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="block text-[#E6DBD4]/85 hover:text-[#FFFFFF] transition-colors"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#E6DBD4]/80">
            <p>
              © {new Date().getFullYear()} Kassy Araújo · Design de Sobrancelhas &amp; Estética
              Facial
            </p>
            <div className="inline-flex items-center gap-2 text-[#E6D2CE]">
              <KassyArchMark className="w-14 h-2.5 text-[#E6D2CE]/75" />
              <span className="font-serif italic text-[14px]">
                Sua beleza natural em evidência
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
