import { HERO_IMAGES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { ArrowRight, Ruler } from 'lucide-react';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onQuoteAtelier: () => void;
}

export function HeroSection({
  onExploreCatalog,
  onQuoteAtelier,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#FFF8F4] pt-8 pb-14 lg:pt-14 lg:pb-20"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda (50%) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-[#B88A43]">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[#B88A43] shrink-0"
              />
              <span>Moda Inclusiva &amp; Taller Artesanal · Guayaquil, Ecuador</span>
            </div>

            <h1
              className="font-editorial text-[#750C24] font-semibold tracking-tight leading-[1.06] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 4.3vw, 3.9rem)' }}
            >
              Viste tus curvas con confianza y ajuste perfecto.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#292329]/85 max-w-[54ch]">
              Descubre nuestra colección lista para usar en tallas reales{' '}
              <strong className="font-semibold text-[#750C24]">M a XXL</strong> o
              co-crea tu blusa, vestido o traje de baño confeccionado exactamente a
              tus medidas.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#750C24] text-white text-[14px] font-semibold hover:bg-[#5C081B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#750C24]"
              >
                <span>Explorar Catálogo M–XXL</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={onQuoteAtelier}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#292329] text-white text-[14px] font-semibold hover:bg-[#750C24] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292329]"
              >
                <Ruler className="w-4 h-4 text-[#B88A43]" strokeWidth={1.75} />
                <span>Cotizar Confección a Medida</span>
              </button>
            </div>

            <div className="pt-4 border-t border-[#B88A43]/30 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#292329]/75">
              <span>Tallas reales 40 a 54 EC</span>
              <span aria-hidden="true" className="text-[#B88A43] font-bold">·</span>
              <span>Confección en 3 a 5 días hábiles</span>
              <span aria-hidden="true" className="text-[#B88A43] font-bold">·</span>
              <span>Colinas de la Alborada</span>
            </div>
          </div>

          {/* Columna Derecha (50% - Composición Editorial) */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              {/* Fotografía Principal */}
              <div className="col-span-8 sm:col-span-8 relative rounded-2xl overflow-hidden bg-white aspect-[3/4] shadow-md border border-[#B88A43]/60">
                <ResilientImage
                  src={HERO_IMAGES.main}
                  alt="Mujer latina con curvas reales luciendo blusa envolvente terracota y pantalón crema de lino en Guayaquil"
                  fallbackTitle="Colección Tallas Reales M–XXL"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Columna Secundaria: Foto Taller + Tarjeta Flotante Burdeos */}
              <div className="col-span-4 sm:col-span-4 flex flex-col gap-4">
                <div className="rounded-xl overflow-hidden bg-white aspect-[4/3] shadow-md border border-[#B88A43]/50">
                  <ResilientImage
                    src={HERO_IMAGES.atelier}
                    alt="Mesa de taller de costura artesanal en Guayaquil con telas de lino, viscosa, tijeras y cinta métrica"
                    fallbackTitle="Atelier Fashion Gaesit"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Tarjeta flotante Burdeos con borde dorado */}
                <div className="rounded-xl bg-[#750C24] text-white p-4 sm:p-5 shadow-lg border border-[#B88A43]/60">
                  <p className="font-editorial text-[20px] leading-tight font-semibold text-white mb-2">
                    100% A Medida
                  </p>
                  <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-white/90">
                    Adaptamos cada patrón a tu busto, cintura y cadera con garantía
                    de reajuste.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
