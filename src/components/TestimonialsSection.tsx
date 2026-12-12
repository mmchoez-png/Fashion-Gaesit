import { TESTIMONIALS } from '../data/catalog';
import { Star } from 'lucide-react';

export function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#F3D9DF]/60 border-t border-[#B88A43]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-[13px] font-semibold text-[#B88A43] tracking-wide mb-2">
            Experiencias Verificadas en Ecuador
          </p>
          <h2
            className="font-editorial text-[#750C24] font-semibold leading-tight text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)' }}
          >
            Clientas Reales, Ajustes Perfectos
          </h2>
          <div className="w-20 h-1 bg-[#B88A43] mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white rounded-xl p-6 sm:p-7 border border-[#B88A43]/40 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div
                  className="flex items-center gap-1 text-[#B88A43]"
                  aria-label={`Calificación de ${item.rating} sobre 5 estrellas`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#B88A43] text-[#B88A43]"
                    />
                  ))}
                </div>

                <p className="text-[14.5px] leading-[1.65] text-[#292329]/85">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="pt-4 border-t border-[#B88A43]/30">
                <cite className="not-italic block font-semibold text-[15px] text-[#292329]">
                  {item.name}
                </cite>
                <span className="block text-[12.5px] text-[#B88A43] mt-0.5">
                  {item.city} · {item.garment}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
