import { useState, useEffect } from 'react';
import { X, Plus, Scissors, Ruler, Sparkles, Check } from 'lucide-react';
import type { GarmentSize, Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductQuickViewModalProps {
  product: Product | null;
  initialSize?: GarmentSize;
  onClose: () => void;
  onAddToCart: (product: Product, size: GarmentSize) => void;
  onCustomize: (product: Product) => void;
}

const SIZE_SPECS: Record<GarmentSize, { bust: string; waist: string; hip: string; ec: string }> = {
  M: { bust: '94 – 98 cm', waist: '76 – 80 cm', hip: '100 – 104 cm', ec: '40 – 42' },
  L: { bust: '100 – 105 cm', waist: '82 – 87 cm', hip: '106 – 111 cm', ec: '44 – 46' },
  XL: { bust: '107 – 113 cm', waist: '89 – 95 cm', hip: '113 – 119 cm', ec: '48 – 50' },
  XXL: { bust: '115 – 122 cm', waist: '97 – 104 cm', hip: '121 – 128 cm', ec: '52 – 54' },
};

export function ProductQuickViewModal({
  product,
  initialSize = 'L',
  onClose,
  onAddToCart,
  onCustomize,
}: ProductQuickViewModalProps) {
  const [chosenSize, setChosenSize] = useState<GarmentSize>(initialSize);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setChosenSize(product.sizes.includes(initialSize) ? initialSize : product.sizes[0]);
      setAdded(false);
    }
  }, [product, initialSize]);

  if (!product) return null;

  const spec = SIZE_SPECS[chosenSize];

  const handleAdd = () => {
    onAddToCart(product, chosenSize);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 850);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#292329]/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      <div
        className="relative w-full max-w-4xl bg-[#FFF8F4] rounded-2xl border border-[#B88A43]/50 shadow-2xl overflow-hidden flex flex-col md:flex-row"
        style={{ maxHeight: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista rápida"
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-white/95 border border-[#B88A43]/40 text-[#292329] flex items-center justify-center shadow-md hover:bg-[#750C24] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Columna Izquierda: Imagen bloqueada al 50% en escritorio y altura controlada en móvil */}
        <div
          className="relative w-full md:w-1/2 shrink-0 overflow-hidden bg-[#F3D9DF]/40 h-56 sm:h-72 md:h-auto md:min-h-[460px]"
          style={{ flexBasis: '50%' }}
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full object-cover block ${product.imageClassName ?? 'object-top'}`}
          />
          <span className="absolute bottom-3 left-3 z-10 px-3 py-1 rounded-md bg-[#292329]/90 text-white text-[11px] font-semibold tracking-wider uppercase">
            {product.category} · Patronaje Real
          </span>
        </div>

        {/* Columna Derecha: Detalles con ancho estricto y scroll vertical */}
        <div
          className="w-full md:w-1/2 min-w-0 p-5 sm:p-7 overflow-y-auto flex flex-col justify-between gap-5"
          style={{ flexBasis: '50%', minWidth: 0 }}
        >
          <div className="pr-5">
            <p className="text-[12px] font-semibold text-[#B88A43] uppercase tracking-wider">
              {product.textile}
            </p>
            <h3
              id="quickview-title"
              className="font-editorial text-xl sm:text-[25px] font-bold text-[#750C24] leading-tight mt-1"
            >
              {product.name}
            </h3>
            <p className="text-[22px] font-bold text-[#292329] mt-2 tabular-nums">
              ${product.price.toFixed(2)}{' '}
              <span className="text-xs font-normal text-[#292329]/60">IVA incluido</span>
            </p>

            <p className="text-[13.5px] text-[#292329]/80 leading-relaxed mt-3">
              {product.fitNote}
            </p>

            {/* Selector de talla */}
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#292329]">
                  Elige tu talla real:
                </span>
                <span className="text-xs font-medium text-[#750C24]">
                  Equivalencia EC {spec.ec}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setChosenSize(sz)}
                    className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      chosenSize === sz
                        ? 'bg-[#750C24] text-white border-[#750C24] shadow-xs'
                        : 'bg-white text-[#292329] border-[#B88A43]/40 hover:bg-[#F3D9DF]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Medidas en cm de la talla activa */}
            <div className="mt-4 p-3.5 rounded-xl bg-white border border-[#B88A43]/35">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#750C24] mb-2">
                <Ruler className="w-3.5 h-3.5 text-[#B88A43] shrink-0" />
                <span>Medidas de referencia — Talla {chosenSize}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-lg bg-[#FFF8F4]">
                  <span className="block text-[10px] text-[#292329]/60 uppercase">Busto</span>
                  <strong className="text-[#292329] text-[11px] sm:text-xs">{spec.bust}</strong>
                </div>
                <div className="p-2 rounded-lg bg-[#FFF8F4]">
                  <span className="block text-[10px] text-[#292329]/60 uppercase">Cintura</span>
                  <strong className="text-[#292329] text-[11px] sm:text-xs">{spec.waist}</strong>
                </div>
                <div className="p-2 rounded-lg bg-[#FFF8F4]">
                  <span className="block text-[10px] text-[#292329]/60 uppercase">Cadera</span>
                  <strong className="text-[#292329] text-[11px] sm:text-xs">{spec.hip}</strong>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 text-xs text-[#292329]/75">
              <Sparkles className="w-4 h-4 text-[#B88A43] shrink-0 mt-0.5" />
              <span>
                Confección artesanal en Guayaquil. ¿Estás entre dos tallas? Pídela ajustada a tus medidas exactas.
              </span>
            </div>
          </div>

          {/* Botones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#B88A43]/30">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#750C24] text-white text-xs font-semibold hover:bg-[#5C081B] transition-colors cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>¡Añadido a tu bolsa!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 shrink-0" />
                  <span>Agregar Talla {chosenSize}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onCustomize(product);
              }}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#292329] text-white text-xs font-semibold hover:bg-[#750C24] transition-colors cursor-pointer"
            >
              <Scissors className="w-4 h-4 text-[#B88A43] shrink-0" />
              <span>Adaptar a Medida</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}