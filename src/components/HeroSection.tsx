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
    <section id="inicio" className="bg-paper-grain pt-20 sm:pt-22">
      {/* 1. Hero Editorial em Campanha de Estúdio — Texto limpo à esquerda + Retrato 4:5 sem cortes à direita */}
      <div className="max-w-[1380px] mx-auto px-2.5 sm:px-5">
        <div className="relative w-full rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#332A26] text-[#FAF8F5] shadow-editorial ring-1 ring-inset ring-[#FAF8F5]/12">
          {/* Atmosfera quente sutil de clínica premium */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(154,112,106,0.22),transparent_58%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(38,34,32,0.55),transparent_60%)]"
          />

          <div className="relative z-10 max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-14 py-9 sm:py-12 lg:py-14 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Coluna Editorial Esquerda — zero ruído visual atrás da tipografia */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-6 lg:col-span-6 max-w-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <KassyArchMark className="w-11 h-2 text-[#D7BDB8]/90 shrink-0" />
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6D2CE]">
                  Visagismo · Naturalidade · Madalena, Recife
                </p>
              </div>

              <h1 className="font-serif font-normal text-[#FAF8F5] leading-[1.02] tracking-[-0.018em] text-[clamp(2.15rem,4.1vw,3.85rem)]">
                Sobrancelhas desenhadas
                <span className="block italic font-normal text-[#F2E6E2] mt-1">
                  para o seu rosto
                </span>
              </h1>

              <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.68] font-light text-[#FAF8F5]/90 max-w-md">
                Atendimento individual sem pressa: você aprova o mapeamento no espelho antes de
                qualquer remoção, garantindo fios naturais e olhar descansado.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="atelier-cta inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#7D5550] hover:bg-[#9A706A] text-[#FFFFFF] text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 shadow-sm ring-1 ring-[#FAF8F5]/22"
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

              <p className="mt-7 pt-5 border-t border-[#FAF8F5]/14 text-[12px] text-[#E6DBD4]/82 tabular-nums">
                Terça a Sexta 09h–19h30 · Sábado 09h–16h · Atendimento com hora marcada
              </p>
            </motion.div>

            {/* Coluna Fotográfica Direita — Proporção nativa 4:5 protegida, tratamento tonal quente e vinheta editorial */}
            <motion.div
              initial={{ opacity: 0.85, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-6 lg:col-span-6 flex justify-center md:justify-end"
            >
              <div className="relative w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[460px] aspect-[4/5] rounded-[20px] overflow-hidden bg-[#262220] shadow-editorial-lg ring-1 ring-inset ring-[#FAF8F5]/18">
                <SafeImage
                  src={STUDIO_ASSETS.kassyPortrait}
                  alt="Kassy Araújo no estúdio — Designer de sobrancelhas e especialista em estética facial"
                  className="w-full h-full object-cover scale-[1.16] origin-[54%_58%] sepia-[0.14] saturate-[0.82] contrast-[1.05] brightness-[0.97]"
                  fallbackTitle="Kassy Araújo"
                  loading="eager"
                  fetchPriority="high"
                />
                {/* Vinheta periférica quente para suavizar prateleiras ao fundo e concentrar luz no rosto */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_72%_at_52%_40%,transparent_46%,rgba(38,34,32,0.46)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#262220]/65 via-[#262220]/15 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-[#FAF8F5]/14"
                />
              </div>
            </motion.div>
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
