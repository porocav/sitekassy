import { Instagram } from 'lucide-react';
import { STUDIO_INFO, TESTIMONIALS } from '../data/studioData';
import { KassyArchMark } from './HallmarkMarks';
import { SafeImage } from './SafeImage';

export function TestimonialsAndClosing() {
  return (
    <section
      id="depoimentos"
      className="py-16 sm:py-24 bg-[#F2ECE7]/65 border-t border-[#E4D9D2] scroll-mt-16"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <KassyArchMark className="w-10 h-2 text-[#9A706A]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7D5550]">
                Relatos reais · WhatsApp e Instagram
              </p>
            </div>
            <h2 className="font-serif font-normal text-[#262220] leading-[1.06] tracking-[-0.012em] text-[clamp(2.1rem,3.4vw,2.95rem)]">
              O que dizem as{' '}
              <span className="italic text-[#7D5550]">nossas clientes</span>
            </h2>
          </div>

          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#7D5550] hover:text-[#262220] underline underline-offset-4 decoration-[#7D5550]/45 hover:decoration-[#262220] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
            <span>Ver feedbacks nos destaques do {STUDIO_INFO.instagram} ↗</span>
          </a>
        </div>

        {/* Grade de 4 depoimentos editoriais com foto real da cliente e citação serifada */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="rounded-[18px] bg-[#FAF8F5] border border-[#E4D9D2] p-6 flex flex-col justify-between transition-shadow duration-300 hover:shadow-editorial"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#7D5550] font-medium">
                    Via {review.channel}
                  </span>
                  <span
                    aria-label="Avaliação 5 de 5"
                    className="text-[11px] tracking-[0.12em] text-[#7D5550] tabular-nums"
                  >
                    ★★★★★
                  </span>
                </div>

                <blockquote className="mt-4 font-serif italic text-[16px] leading-[1.52] text-[#262220]">
                  {review.quote}
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E4D9D2]/85 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#F2ECE7] border border-[#E4D9D2] shrink-0">
                  <SafeImage
                    src={review.photo}
                    alt={review.photoAlt}
                    objectPosition={review.objectPosition}
                    className="w-full h-full object-cover"
                    fallbackTitle={review.name}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-[#262220] truncate">
                    {review.name}
                  </p>
                  <p className="text-[11.5px] text-[#5F5651] truncate">
                    {review.ageOrRole}
                  </p>
                  <p className="text-[11px] text-[#7D5550] truncate mt-0.5">
                    {review.service}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
