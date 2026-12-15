import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildWhatsAppUrl,
  STUDIO_INFO,
  TRANSFORMATION_CASES,
} from '../data/studioData';
import { KassyArchMark } from './HallmarkMarks';
import { SafeImage } from './SafeImage';

export function TransformationShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const updateSliderFromClientX = useCallback((clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, rawPct));
    setSliderPos(clamped);
  }, []);

  const current = TRANSFORMATION_CASES[activeIdx];
  const hasRealBeforeAfter = Boolean(current.beforeSrc);
  const caseWhatsAppUrl = buildWhatsAppUrl(
    `Olá Kassy! Vi os resultados de ${current.protocolName} no site e quero agendar meu design.`
  );

  return (
    <section
      id="resultados"
      className="py-18 sm:py-24 bg-[#332A26] text-[#FAF8F5] relative overflow-hidden scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(154,112,106,0.22),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(125,96,85,0.14),transparent_55%)]"
      />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Cabeçalho e Seletor de Casos */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <KassyArchMark className="w-12 h-2 text-[#D7BDB8]/80 shrink-0" />
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#E6D2CE]">
                Antes &amp; Depois · Arraste para comparar
              </p>
            </div>
            <h2 className="font-serif font-normal text-[#FAF8F5] leading-[1.06] tracking-[-0.012em] text-[clamp(2.1rem,3.8vw,3.25rem)]">
              Resultados reais{' '}
              <span className="italic text-[#E6D2CE]">sem perder a naturalidade</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Selecionar caso de transformação"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-[#FFFFFF]/8 border border-[#FFFFFF]/16"
          >
            {TRANSFORMATION_CASES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveIdx(idx);
                    setSliderPos(50);
                  }}
                  className={`px-3.5 py-2 rounded-[7px] text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FAF8F5] text-[#262220]'
                      : 'text-[#E6DBD4] hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="tabular-nums opacity-70 mr-1">{item.number}.</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparativo Antes & Depois em proporção retrato 3:4 real */}
        <div className="grid grid-cols-1 md:grid-cols-[300px_minmax(0,1fr)] lg:grid-cols-[440px_minmax(0,1fr)] gap-8 lg:gap-12 items-center">
          <div className="flex justify-center md:justify-start items-center">
            <div
              ref={sliderRef}
              role="slider"
              tabIndex={0}
              aria-label={`Arrastar comparativo antes e depois de ${current.label}`}
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={(e) => {
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // Ignora eventos sintéticos sem pointerId ativo
                }
                isDraggingRef.current = true;
                setIsDragging(true);
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDraggingRef.current) return;
                updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
                isDraggingRef.current = false;
                setIsDragging(false);
              }}
              onPointerCancel={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
                isDraggingRef.current = false;
                setIsDragging(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setSliderPos((prev) => Math.max(8, prev - 5));
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setSliderPos((prev) => Math.min(92, prev + 5));
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  setSliderPos(8);
                } else if (e.key === 'End') {
                  e.preventDefault();
                  setSliderPos(92);
                }
              }}
              className="group/slider relative w-full max-w-[440px] md:max-w-none aspect-[3/4] rounded-[18px] overflow-hidden bg-[#262220] ring-1 ring-inset ring-[#FFFFFF]/14 select-none touch-pan-y cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6D2CE]"
            >
              <div className="pointer-events-none w-full h-full overflow-hidden">
                <div
                  className="w-full h-full"
                  style={
                    current.afterTransform
                      ? {
                          transform: current.afterTransform,
                          transformOrigin: '50% 50%',
                        }
                      : undefined
                  }
                >
                  <SafeImage
                    src={current.src}
                    alt={`Depois — ${current.alt}`}
                    objectPosition={current.objectPosition}
                    draggable={false}
                    className="w-full h-full object-cover select-none"
                    fallbackTitle={current.label}
                  />
                </div>
              </div>

              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={current.beforeSrc ?? current.src}
                  alt={`Antes — ${current.alt}`}
                  loading="lazy"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  style={{
                    objectPosition: current.objectPosition,
                    ...(current.beforeTransform
                      ? {
                          transform: current.beforeTransform,
                          transformOrigin: '50% 50%',
                        }
                      : {}),
                  }}
                  className={`w-full h-full object-cover select-none ${
                    hasRealBeforeAfter
                      ? ''
                      : 'saturate-[0.55] contrast-[0.87] brightness-[0.94] sepia-[0.06]'
                  }`}
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 z-10 w-px bg-[#FAF8F5]/95"
                style={{ left: `${sliderPos}%` }}
              >
                <span
                  className={`pointer-events-auto touch-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#FAF8F5] text-[#262220] shadow-[0_10px_28px_-4px_rgba(0,0,0,0.45)] ring-2 ring-[#332A26]/20 group-focus-visible/slider:ring-4 group-focus-visible/slider:ring-[#E6D2CE]/70 flex items-center justify-center transition-transform duration-150 ${
                    isDragging ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5 stroke-[2.2] -mr-0.5" />
                  <ChevronRight className="w-3.5 h-3.5 stroke-[2.2] -ml-0.5" />
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 py-4 bg-gradient-to-t from-[#262220]/88 via-[#262220]/35 to-transparent flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-[#FAF8F5]">
                <span
                  className={`transition-opacity duration-150 ${
                    sliderPos < 26 ? 'opacity-30' : 'opacity-100'
                  }`}
                >
                  {hasRealBeforeAfter ? 'Antes · Natural' : 'Referência pré-design'}
                </span>
                <span
                  className={`transition-opacity duration-150 ${
                    sliderPos > 74 ? 'opacity-30' : 'opacity-100'
                  }`}
                >
                  Depois · {current.protocolName}
                </span>
              </div>
            </div>
          </div>

          <motion.div
            key={current.id}
            initial={{ opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 flex flex-col justify-between py-1"
          >
            <div>
              <p className="text-[12px] tracking-[0.06em] text-[#E6D2CE] tabular-nums">
                Caso {current.number} · {current.protocolName}
              </p>

              <h3 className="mt-3 font-serif font-normal text-[clamp(1.75rem,2.8vw,2.45rem)] leading-[1.16] text-[#FFFFFF]">
                {current.title}
              </h3>

              <div className="mt-7 divide-y divide-[#FFFFFF]/14 border-y border-[#FFFFFF]/14 text-[14px]">
                <div className="py-4 grid grid-cols-12 gap-3">
                  <span className="col-span-4 sm:col-span-3 text-[11.5px] uppercase tracking-[0.12em] text-[#E6D2CE] pt-0.5">
                    Desafio
                  </span>
                  <p className="col-span-8 sm:col-span-9 font-normal tracking-[0.006em] leading-[1.68] text-[#FAF8F5]/92">
                    {current.challenge}
                  </p>
                </div>
                <div className="py-4 grid grid-cols-12 gap-3">
                  <span className="col-span-4 sm:col-span-3 text-[11.5px] uppercase tracking-[0.12em] text-[#E6D2CE] pt-0.5">
                    Método
                  </span>
                  <p className="col-span-8 sm:col-span-9 font-normal tracking-[0.006em] leading-[1.68] text-[#FAF8F5]/92">
                    {current.approach}
                  </p>
                </div>
                <div className="py-4 grid grid-cols-12 gap-3">
                  <span className="col-span-4 sm:col-span-3 text-[11.5px] uppercase tracking-[0.12em] text-[#E6D2CE] pt-0.5">
                    Resultado
                  </span>
                  <p className="col-span-8 sm:col-span-9 font-normal tracking-[0.006em] leading-[1.68] text-[#FAF8F5]/92">
                    {current.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-6 tabular-nums">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#E6DBD4]/88">
                    Tempo de sessão
                  </p>
                  <p className="mt-1 font-serif text-[23px] text-[#FFFFFF]">
                    {current.duration}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#E6DBD4]/88">
                    Durabilidade média
                  </p>
                  <p className="mt-1 font-serif text-[23px] text-[#FFFFFF]">
                    {current.maintenance}
                  </p>
                  {current.maintenanceNote && (
                    <p className="mt-1 text-[11.5px] font-light italic text-[#E6DBD4]/80">
                      {current.maintenanceNote}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FFFFFF]/14 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div className="max-w-sm">
                <p className="font-serif italic text-[17px] leading-[1.45] text-[#FAF8F5]">
                  “{current.clientQuote}”
                </p>
                <p className="mt-1.5 text-[11.5px] text-[#E6D2CE]">
                  {current.clientName}
                </p>
              </div>

              <a
                href={caseWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-cta self-start sm:self-end inline-flex items-center gap-3 pl-5 pr-1.5 py-2 rounded-full bg-[#7D5550] hover:bg-[#9A706A] text-[#FFFFFF] text-[12.5px] font-medium whitespace-nowrap shrink-0"
              >
                <span>Quero meu design</span>
                <span className="w-7 h-7 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
                  <ArrowRight
                    className="atelier-cta-icon w-3.5 h-3.5 stroke-[1.8]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Link editorial para resultados contínuos no Instagram */}
        <div className="mt-10 pt-6 border-t border-[#FFFFFF]/12 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#E6D2CE]">
          <span>
            Todos os atendimentos são fotografados apenas com autorização do cliente e luz natural.
          </span>
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-[#F2E6E2] hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#F2E6E2]/50 hover:decoration-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
            <span>Ver mais resultados no {STUDIO_INFO.instagram} ↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
