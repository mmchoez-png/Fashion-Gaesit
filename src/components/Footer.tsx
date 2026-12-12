import { MapPin, MessageCircle } from 'lucide-react';
import type { GarmentCategory } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectCategory: (cat: GarmentCategory) => void;
  onOpenPolicyModal: (topic: 'reajustes' | 'envios') => void;
  onOpenModistaModal: () => void;
  onOpenAdminModal: () => void;
}

export function Footer({
  onSelectCategory,
  onOpenPolicyModal,
  onOpenModistaModal,
  onOpenAdminModal,
}: FooterProps) {
  const handleCatalogJump = (cat: GarmentCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('catalogo');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-[#B88A43]">
      {/* Sección Superior en Burdeos #750C24 */}
      <div className="bg-[#750C24] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Columna 1: Marca & Dirección */}
            <div className="space-y-4">
              <BrandLogo
                color="#FFFFFF"
                textColor="#FFFFFF"
                subtextColor="rgba(255,255,255,0.75)"
                size="md"
              />

              <p className="text-[13.5px] text-white/85 leading-relaxed max-w-[32ch]">
                Moda femenina inclusiva y confección artesanal a la medida diseñada
                para celebrar siluetas reales en Ecuador.
              </p>

              <div className="flex items-start gap-2.5 text-[13px] text-white/90 pt-1">
                <MapPin
                  className="w-4 h-4 text-[#B88A43] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <span>
                  Colinas de la Alborada, Guayaquil, Ecuador
                  <span className="block text-[12px] text-white/70 mt-0.5">
                    Lun–Sáb · 09:30 a 18:30 (Previa cita o tienda)
                  </span>
                </span>
              </div>
            </div>

            {/* Columna 2: Enlaces de Catálogo */}
            <div>
              <h3 className="font-editorial text-[20px] font-semibold text-white mb-4">
                Catálogo
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCatalogJump('Blusas')}
                    className="hover:text-[#B88A43] transition-colors cursor-pointer"
                  >
                    Blusas Frescas M–XXL
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCatalogJump('Pantalones')}
                    className="hover:text-[#B88A43] transition-colors cursor-pointer"
                  >
                    Pantalones de Tiro Alto
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCatalogJump('Vestidos')}
                    className="hover:text-[#B88A43] transition-colors cursor-pointer"
                  >
                    Vestidos Fluidos &amp; Midi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCatalogJump('Playa')}
                    className="hover:text-[#B88A43] transition-colors cursor-pointer"
                  >
                    Trajes de Baño UV &amp; Playa
                  </button>
                </li>
                <li>
                  <a
                    href="#atelier"
                    className="hover:text-[#B88A43] transition-colors inline-block"
                  >
                    Confección a Medida
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 3: Atención al Cliente */}
            <div>
              <h3 className="font-editorial text-[20px] font-semibold text-white mb-4">
                Atención al Cliente
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-white/85">
                <li>
                  <a
                    href="#calculadora"
                    className="hover:text-[#B88A43] transition-colors inline-block"
                  >
                    Tabla y Calculadora de Tallas (cm)
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicyModal('reajustes')}
                    className="hover:text-[#B88A43] transition-colors cursor-pointer text-left"
                  >
                    Política de Reajustes Garantizados
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicyModal('envios')}
                    className="hover:text-[#B88A43] transition-colors cursor-pointer text-left"
                  >
                    Envíos en Guayaquil y Provincias
                  </button>
                </li>
                <li>
                  <a
                    href="#asesoria"
                    className="hover:text-[#B88A43] transition-colors inline-block"
                  >
                    Asesoría de Imagen &amp; Cuidado Textil
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 4: Asesoría Directa */}
            <div className="space-y-4">
              <h3 className="font-editorial text-[20px] font-semibold text-white">
                Asesoría Directa
              </h3>
              <p className="text-[13.5px] text-white/85 leading-relaxed">
                ¿Dudas entre dos tallas o deseas elegir telas personalizadas?
                Conversa directamente con nuestras modistas en Guayaquil.
              </p>
              <button
                type="button"
                onClick={onOpenModistaModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-[#750C24] text-[13.5px] font-semibold hover:bg-[#F3D9DF] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 text-[#750C24]" strokeWidth={2} />
                <span>Hablar con una Modista</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sección Inferior en Carbón #292329 (Cierre bicolor elegante) */}
      <div className="bg-[#292329] text-white/80 py-5">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px]">
          <div className="flex flex-wrap items-center gap-4"><p>© {new Date().getFullYear()} Fashion Gaesit · Guayaquil, Ecuador.</p><button type="button" onClick={onOpenAdminModal} className="px-2.5 py-1 rounded-md bg-white/10 text-white/90 hover:bg-[#750C24] hover:text-white transition-colors cursor-pointer font-medium">Panel del Taller (Modista)</button></div>
          <p className="text-[#B88A43] font-medium">Tallas reales M–XXL y patronaje artesanal a medida.</p>
        </div>
      </div>
    </footer>
  );
}
