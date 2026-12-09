import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PROCESS_STEPS,
  PROFESSIONAL_CREDENTIALS,
  STUDIO_ASSETS,
  STUDIO_INFO,
} from '../data/studioData';
import { KassyArchMark } from './HallmarkMarks';
import { SafeImage } from './SafeImage';

export function IntroAndGallerySection() {
  const processWhatsAppUrl = buildWhatsAppUrl(
    'Olá Kassy! Gostaria de agendar uma avaliação visagista e meu atendimento no estúdio.'
  );

  return (
    <>
      {/* 5. Como funciona o atendimento (colunas arquitetônicas com filetes, sem caixas repetidas) */}
      <section
        id="como-funciona"
        className="py-16 sm:py-24 bg-[#F2ECE7]/70 border-y border-[#E4D9D2] scroll-mt-16"
      >
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <KassyArchMark className="w-10 h-2 text-[#9A706A]" />
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550]">
                  Como funciona o atendimento
                </p>
              </div>
              <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2.1rem,3.4vw,2.95rem)]">
                Da primeira conversa ao{' '}
                <span className="italic text-[#7D5550]">resultado final</span>
              </h2>
            </div>

            <a
              href={processWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="atelier-cta self-start md:self-auto inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#7D5550] hover:bg-[#5F483F] text-[#FFFFFF] text-[12.5px] font-medium whitespace-nowrap shrink-0"
            >
              <span>Agendar meu horário</span>
              <span className="w-7 h-7 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
                <ArrowRight
                  className="atelier-cta-icon w-3.5 h-3.5 stroke-[1.8]"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>

          <div className="border-t border-[#E4D9D2] pt-8 sm:pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#E4D9D2]">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`flex flex-col justify-between ${
                  idx === 0
                    ? 'md:pr-9'
                    : idx === 1
                      ? 'md:px-9'
                      : 'md:pl-9'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-serif text-[34px] text-[#7D5550] tabular-nums leading-none">
                      {step.number}
                    </span>
                    <span className="text-[11.5px] uppercase tracking-[0.14em] text-[#5F5651] tabular-nums">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-[24px] font-normal text-[#262220] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] font-light text-[#5F5651]">
                    {step.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-[#E4D9D2]/80 text-[12.5px] font-medium text-[#7D5550]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sobre a profissional: dossiê editorial com foto, história, certificações, biossegurança e ativos */}
      <section id="sobre" className="py-16 sm:py-24 bg-paper-grain scroll-mt-16">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Esquerda: Retrato oficial da profissional + Ambiente acolhedor */}
            <div className="lg:col-span-5 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8">
                <div className="relative aspect-[3/4] w-full rounded-[18px] overflow-hidden bg-[#E6DBD4] shadow-editorial">
                  <SafeImage
                    src={STUDIO_ASSETS.kassyPortrait}
                    alt="Retrato de Kassy Araújo, especialista em design de sobrancelhas e visagismo"
                    className="w-full h-full object-cover object-[50%_20%] scale-[1.48] origin-[50%_26%] kassy-portrait-grade"
                    fallbackTitle="Kassy Araújo"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#332A26]/30 via-transparent to-[#9A706A]/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#FFFFFF]/20 rounded-[18px]"
                  />
                </div>
              </div>

              <div className="col-span-4 space-y-3.5">
                <div className="aspect-[3/4] rounded-[14px] overflow-hidden bg-[#F2ECE7] border border-[#E4D9D2]">
                  <SafeImage
                    src={STUDIO_ASSETS.studioInterior}
                    alt="Ambiente clínico acolhedor do estúdio Kassy Araújo com iluminação natural"
                    className="w-full h-full object-cover"
                    fallbackTitle="Estúdio"
                  />
                </div>
                <KassyArchMark className="w-10 h-2 text-[#9A706A]" />
                <p className="font-serif italic text-[15px] leading-snug text-[#7D5550]">
                  “Cada olhar pede calma, medida exata e respeito aos fios.”
                </p>
              </div>
            </div>

            {/* Direita: História + Dossiê em filetes editoriais */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550] mb-2">
                  Sobre a profissional · +8 anos de prática
                </p>
                <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2.1rem,3.4vw,2.95rem)]">
                  Prazer, <span className="italic text-[#7D5550]">Kassy Araújo</span>
                </h2>
                <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.74] font-light text-[#5F5651]">
                  Especialista em visagismo aplicado ao olhar, construí meu estúdio com uma proposta
                  clara: atender uma mulher por vez, em ambiente reservado, entregando sobrancelhas
                  que valorizam sua expressão natural — sem moldes prontos, sem excessos e sem
                  irritação na pele.
                </p>
              </div>

              <div className="border-y border-[#E4D9D2] divide-y divide-[#E4D9D2]">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <p className="sm:col-span-4 text-[11px] uppercase tracking-[0.16em] text-[#7D5550] font-medium pt-0.5">
                    Formação &amp; Certificações
                  </p>
                  <ul className="sm:col-span-8 space-y-1.5 text-[13.5px] leading-relaxed text-[#5F5651]">
                    {PROFESSIONAL_CREDENTIALS.certifications.map((cert) => (
                      <li key={cert} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#7D5550] shrink-0 mt-1 stroke-[2]"
                          aria-hidden="true"
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <p className="sm:col-span-4 inline-flex items-start gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#7D5550] font-medium pt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Biossegurança Clínica</span>
                  </p>
                  <ul className="sm:col-span-8 space-y-1.5 text-[13.5px] leading-relaxed text-[#5F5651]">
                    {PROFESSIONAL_CREDENTIALS.biosafety.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <p className="sm:col-span-4 inline-flex items-start gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#7D5550] font-medium pt-0.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Fórmulas Botânicas</span>
                  </p>
                  <ul className="sm:col-span-8 space-y-1.5 text-[13.5px] leading-relaxed text-[#5F5651]">
                    {PROFESSIONAL_CREDENTIALS.products.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[12.5px] text-[#5F5651]">
                  {STUDIO_INFO.guaranteeNote}
                </p>
                <a
                  href={processWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-cta inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#7D5550] hover:bg-[#5F483F] text-[#FFFFFF] text-[12.5px] font-medium whitespace-nowrap shrink-0"
                >
                  <span>Agendar pelo WhatsApp</span>
                  <span className="w-6 h-6 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
                    <ArrowRight
                      className="atelier-cta-icon w-3.5 h-3.5 stroke-[1.8]"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
