import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildWhatsAppUrl,
  QUICK_PROOF_STATS,
  STUDIO_ASSETS,
} from '../data/studioData';
import { KassyArchMark } from './HallmarkMarks';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Olá Kassy! Vi seu site e gostaria de agendar meu horário para design de sobrancelhas.'
  );

  return (
    <section id="inicio" className="bg-paper-grain pt-2.5 sm:pt-4">
      {/* 1. Hero Editorial em Tela Cheia Emoldurada */}
      <div className="max-w-[1380px] mx-auto px-2.5 sm:px-5">
        <div className="relative w-full min-h-[76vh] sm:min-h-[82vh] max-h-[840px] rounded-[20px] sm:rounded-[26px] overflow-hidden bg-[#332A26] flex flex-col justify-between shadow-editorial">
          <motion.div
            initial={{ scale: 1.04 }}
            animate={{ scale: 1.005 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 will-change-transform"
          >
            <SafeImage
              src={STUDIO_ASSETS.heroEditorial}
              alt="Retrato em close suave destacando sobrancelhas naturais desenhadas para o rosto e pele luminosa"
              className="w-full h-full object-cover object-[56%_22%] sm:object-[50%_20%]"
              fallbackTitle="Kassy Araújo"
              loading="eager"
            />
          </motion.div>

          {/* Top whisper scrim apenas para nitidez do cabeçalho transparente */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#262220]/34 via-[#262220]/10 to-transparent"
          />
          {/* Scrim suave concentrado no canto inferior esquerdo para preservar o rosto totalmente livre e luminoso */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_18%_92%,rgba(38,34,32,0.74)_0%,rgba(38,34,32,0.34)_48%,transparent_78%)] sm:bg-[radial-gradient(ellipse_56%_56%_at_16%_92%,rgba(38,34,32,0.72)_0%,rgba(38,34,32,0.28)_52%,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#262220]/45 via-[#262220]/12 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[20px] sm:rounded-[26px] ring-1 ring-inset ring-[#FAF8F5]/16"
          />

          <div className="h-24 sm:h-28 shrink-0" aria-hidden="true" />

          {/* Bloco compacto no canto inferior esquerdo — assinatura visual discreta + CTA único */}
          <div className="relative z-10 px-6 sm:px-11 lg:px-14 pb-7 sm:pb-10 pt-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[340px] sm:max-w-[410px] lg:max-w-[440px]"
            >
              <KassyArchMark className="w-12 h-2 text-[#F2E6E2]/80 mb-3" />
              <h1 className="font-serif font-normal text-[#FAF8F5] leading-[1.05] tracking-[-0.015em] text-[clamp(1.85rem,3.1vw,2.95rem)] drop-shadow-[0_1px_12px_rgba(38,34,32,0.25)]">
                Sobrancelhas desenhadas
                <span className="block italic font-normal text-[#F2E6E2] mt-0.5">
                  para o seu rosto
                </span>
              </h1>
              <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.55] font-light tracking-[0.01em] text-[#FAF8F5]/92 max-w-[360px]">
                Visagismo sob medida com fios naturais e mapeamento aprovado no espelho.
              </p>

              <div className="mt-5">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-cta inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#7D5550]/95 hover:bg-[#5F483F] text-[#FFFFFF] text-[12.5px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 shadow-sm ring-1 ring-[#FAF8F5]/22 backdrop-blur-xs"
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
            </motion.div>

            <span className="text-[12px] text-[#FAF8F5]/82 hidden md:inline tabular-nums shrink-0 drop-shadow-[0_1px_8px_rgba(38,34,32,0.3)]">
              Terça a Sábado · 09h às 19h30 · Jardins
            </span>
          </div>
        </div>
      </div>

      {/* 2. Faixa de Prova Rápida */}
      <div className="max-w-[1380px] mx-auto px-2.5 sm:px-5 mt-4">
        <div
          aria-label="Indicadores de experiência do estúdio"
          className="rounded-[18px] bg-[#F2ECE7] border border-[#E4D9D2] px-6 sm:px-10 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-[#E4D9D2]"
        >
          {QUICK_PROOF_STATS.map((stat, idx) => (
            <div
              key={stat.value}
              className={`flex flex-col justify-center ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
              }`}
            >
              <p className="font-serif text-[28px] sm:text-[32px] leading-none text-[#262220] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.5] font-light text-[#5F5651]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
