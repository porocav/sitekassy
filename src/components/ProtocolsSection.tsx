import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildWhatsAppUrl,
  PROTOCOLS,
  STUDIO_INFO,
  type Protocol,
} from '../data/studioData';
import { KassyArchMark } from './HallmarkMarks';
import { SafeImage } from './SafeImage';

interface ProtocolsSectionProps {
  onViewProtocol: (protocol: Protocol) => void;
}

export function ProtocolsSection({ onViewProtocol }: ProtocolsSectionProps) {
  return (
    <section
      id="servicos"
      className="py-16 sm:py-24 bg-paper-grain scroll-mt-16"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Cabeçalho editorial */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 pb-8 border-b border-[#E4D9D2]">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-2.5">
              <KassyArchMark className="w-10 h-2 text-[#9A706A]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550]">
                Menu de atendimentos · Valores transparentes
              </p>
            </div>
            <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2.15rem,3.6vw,3.15rem)]">
              Escolha o cuidado ideal{' '}
              <span className="italic text-[#7D5550]">para o seu olhar</span>
            </h2>
          </div>

          <p className="text-[13.5px] leading-[1.6] font-light text-[#5F5651] max-w-sm">
            {STUDIO_INFO.guaranteeNote}
          </p>
        </div>

        {/* Grade fotográfica editorial 3x2 com links limpos (sem repetição pesada de botões) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {PROTOCOLS.map((protocol, index) => {
            const whatsAppUrl = buildWhatsAppUrl(
              `Olá Kassy! Quero agendar ${protocol.title} (${protocol.priceFormatted}). Quais horários você tem disponíveis?`
            );

            return (
              <motion.article
                key={protocol.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onViewProtocol(protocol)}
                    aria-label={`Ver etapas de ${protocol.title}`}
                    className="relative block w-full aspect-[3/4] rounded-[18px] overflow-hidden bg-[#F2ECE7] border border-[#E4D9D2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D5550]"
                  >
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
                      <SafeImage
                        src={protocol.image}
                        alt={protocol.imageAlt}
                        objectPosition={protocol.objectPosition}
                        className={`w-full h-full object-cover sepia-[0.06] contrast-[1.02] ${protocol.imageClassName ?? ''}`}
                        fallbackTitle={protocol.title}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_74%_76%_at_50%_46%,transparent_55%,rgba(38,34,32,0.22)_100%)]"
                    />
                  </button>

                  <div className="pt-5">
                    <div className="flex items-center justify-between gap-3 text-[11.5px] text-[#7D5550] tabular-nums">
                      <span className="uppercase tracking-[0.14em]">{protocol.code}</span>
                      <span>Duração {protocol.duration} · {protocol.durability}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-[25px] font-normal leading-tight text-[#262220]">
                      {protocol.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-[1.65] font-light text-[#5F5651]">
                      {protocol.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E4D9D2] flex items-center justify-between gap-3">
                  <div>
                    <span className="block font-serif text-[21px] text-[#262220] leading-none tabular-nums">
                      {protocol.priceFormatted}
                    </span>
                    <button
                      type="button"
                      onClick={() => onViewProtocol(protocol)}
                      className="mt-1.5 text-[12px] font-normal text-[#5F5651] hover:text-[#7D5550] underline underline-offset-4 decoration-[#E4D9D2] hover:decoration-[#7D5550] transition-colors cursor-pointer"
                    >
                      Ver etapas
                    </button>
                  </div>

                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cta inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E4D9D2] hover:border-[#7D5550] bg-[#FAF8F5] hover:bg-[#7D5550] text-[#7D5550] hover:text-[#FFFFFF] text-[12px] font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Agendar</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 stroke-[1.7] transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
