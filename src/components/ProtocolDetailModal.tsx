import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { buildWhatsAppUrl, type Protocol } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ProtocolDetailModalProps {
  protocol: Protocol | null;
  onClose: () => void;
}

export function ProtocolDetailModal({
  protocol,
  onClose,
}: ProtocolDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!protocol) return;
    const previousFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocused?.focus();
    };
  }, [protocol, onClose]);

  if (!protocol) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Olá Kassy! Quero agendar ${protocol.title} (${protocol.priceFormatted}). Quais horários você tem disponíveis?`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="protocol-detail-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#262220]/62 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[840px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#FAF8F5] border border-[#E4D9D2] shadow-editorial-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do serviço"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF8F5]/95 border border-[#E4D9D2] flex items-center justify-center text-[#262220] hover:border-[#7D5550] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[1.7]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 bg-[#F2ECE7] aspect-[4/3] sm:aspect-[3/2] md:aspect-auto md:min-h-full overflow-hidden">
            <SafeImage
              src={protocol.image}
              alt={protocol.imageAlt}
              objectPosition={protocol.objectPosition}
              className={`w-full h-full object-cover sepia-[0.06] contrast-[1.02] ${protocol.imageClassName ?? ''}`}
              fallbackTitle={protocol.title}
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550] tabular-nums">
                Serviço {protocol.code} · {protocol.duration}
              </p>
              <h2
                id="protocol-detail-title"
                className="mt-2 font-serif text-[30px] sm:text-[32px] font-normal leading-tight text-[#262220]"
              >
                {protocol.title}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#5F5651] tabular-nums">
                Durabilidade média: {protocol.durability}
              </p>

              <p className="mt-4 text-[14.5px] leading-[1.72] font-light text-[#5F5651]">
                {protocol.description}
              </p>

              <div className="mt-5 p-4 rounded-[12px] bg-[#F2ECE7]">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D5550] mb-1">
                  Indicado para
                </p>
                <p className="text-[13.5px] leading-relaxed text-[#262220]">
                  {protocol.idealFor}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#7D5550] mb-3">
                  Etapas incluídas
                </h3>
                <ul className="space-y-2 text-[13.5px] text-[#5F5651]">
                  {protocol.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 stroke-[1.7] text-[#7D5550] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E4D9D2]">
                <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#7D5550] mb-2">
                  Cuidados pós-sessão
                </h3>
                <ul className="space-y-1.5 text-[13px] text-[#5F5651] list-disc list-inside">
                  {protocol.postCare.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E4D9D2] flex flex-wrap items-end justify-between gap-4">
              <div className="tabular-nums">
                <span className="block text-[11.5px] text-[#5F5651]">Investimento</span>
                <span className="font-serif text-[27px] text-[#262220] leading-none">
                  {protocol.priceFormatted}
                </span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-cta inline-flex items-center gap-3 pl-5 pr-1.5 py-2 rounded-full bg-[#7D5550] hover:bg-[#5F483F] text-[#FFFFFF] text-[13px] font-medium whitespace-nowrap shrink-0"
              >
                <span>Agendar pelo WhatsApp</span>
                <span className="w-7 h-7 rounded-full bg-[#FAF8F5] text-[#262220] flex items-center justify-center">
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
    </div>
  );
}
