import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, FAQ_ITEMS } from '../data/studioData';

function HairlineToggle({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative w-3.5 h-3.5 inline-flex items-center justify-center shrink-0"
    >
      <span className="absolute w-3.5 h-[1.25px] bg-current rounded-full transition-transform duration-200" />
      <span
        className={`absolute w-3.5 h-[1.25px] bg-current rounded-full transition-transform duration-200 ${
          isOpen ? 'rotate-0 opacity-0' : 'rotate-90 opacity-100'
        }`}
      />
    </span>
  );
}

export function AccordionSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const faqWhatsAppUrl = buildWhatsAppUrl(
    'Olá Kassy! Tenho uma dúvida antes de agendar meu atendimento.'
  );

  return (
    <section
      id="duvidas"
      className="py-16 sm:py-22 bg-[#FFFFFF] border-y border-[#E4D9D2] scroll-mt-16"
    >
      <div className="max-w-[900px] mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550] mb-2">
            Transparência antes da visita
          </p>
          <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2.15rem,3.6vw,3.15rem)]">
            Dúvidas <span className="italic text-[#7D5550]">frequentes</span>
          </h2>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-[#E4D9D2]">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border-b border-[#E4D9D2] transition-colors duration-200 ${
                  isOpen ? 'bg-[#FAF8F5]/85' : 'bg-transparent'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full py-6 px-2 sm:px-4 grid grid-cols-12 items-center gap-3 text-left group cursor-pointer"
                >
                  <span className="col-span-2 sm:col-span-1 text-[12px] text-[#7D5550] tabular-nums">
                    {faq.number}
                  </span>
                  <span
                    className={`col-span-8 sm:col-span-10 text-[15px] sm:text-[16px] font-medium transition-colors leading-snug ${
                      isOpen
                        ? 'text-[#7D5550]'
                        : 'text-[#262220] group-hover:text-[#7D5550]'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`col-span-2 sm:col-span-1 flex justify-end transition-colors ${
                      isOpen
                        ? 'text-[#7D5550]'
                        : 'text-[#5F5651] group-hover:text-[#262220]'
                    }`}
                  >
                    <HairlineToggle isOpen={isOpen} />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-6 px-2 sm:px-4 grid grid-cols-12 gap-3">
                      <div className="hidden sm:block sm:col-span-1" />
                      <p className="col-span-12 sm:col-span-10 text-[14px] leading-[1.74] font-light text-[#5F5651]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[16px] bg-[#FAF8F5] border border-[#E4D9D2] px-6 py-5">
          <p className="text-[13.5px] font-light text-[#5F5651] text-center sm:text-left">
            Ficou com alguma dúvida específica sobre seus fios ou pele?
          </p>
          <a
            href={faqWhatsAppUrl}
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
    </section>
  );
}
