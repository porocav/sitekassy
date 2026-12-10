import { ArrowUpRight, Check, ShieldCheck, Sparkles } from 'lucide-react';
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
      {/* 5. Como funciona o atendimento (colunas arquitetônicas com filetes e link editorial discreto) */}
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
              className="self-start md:self-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7D5550] hover:text-[#262220] underline underline-offset-4 decoration-[#7D5550]/45 hover:decoration-[#262220] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Agendar avaliação pelo WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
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

      {/* 6. Sobre a profissional: retrato único de altura total + dossiê editorial */}
      <section id="sobre" className="py-16 sm:py-24 bg-paper-grain scroll-mt-16">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[310px_minmax(0,1fr)] lg:grid-cols-[380px_minmax(0,1fr)] gap-8 md:gap-10 lg:gap-14 items-stretch">
            {/* Esquerda: Retrato oficial único preenchendo toda a altura da coluna */}
            <div className="relative w-full aspect-[3/4] md:aspect-auto md:h-full md:min-h-[480px] rounded-[20px] overflow-hidden bg-[#E6DBD4] shadow-editorial">
              <SafeImage
                src={STUDIO_ASSETS.heroKassyPro}
                alt="Retrato de Kassy Araújo, especialista em design de sobrancelhas e visagismo"
                objectPosition="50% 22%"
                className="w-full h-full object-cover"
                fallbackTitle="Kassy Araújo"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#332A26]/20 via-transparent to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#FFFFFF]/20 rounded-[20px]"
              />
            </div>

            {/* Direita: História + Dossiê em filetes editoriais */}
            <div className="min-w-0 flex flex-col justify-center space-y-7">
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <KassyArchMark className="w-10 h-2 text-[#9A706A]" />
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550]">
                    Sobre a profissional · +8 anos de prática
                  </p>
                </div>
                <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2.1rem,3.4vw,2.95rem)]">
                  Prazer, <span className="italic text-[#7D5550]">Kassy Araújo</span>
                </h2>
                <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.74] font-light text-[#5F5651]">
                  Especialista em visagismo aplicado ao olhar, construí meu estúdio com uma proposta
                  clara: atender uma pessoa por vez, com calma e precisão, entregando sobrancelhas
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
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7D5550] hover:text-[#262220] underline underline-offset-4 decoration-[#7D5550]/45 hover:decoration-[#262220] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
