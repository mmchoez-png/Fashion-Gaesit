import { useState } from 'react';
import {
  PRODUCTS,
  type GarmentCategory,
  type GarmentSize,
  type Product,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { Plus, Scissors, Check, SlidersHorizontal } from 'lucide-react';

const CATEGORIES: GarmentCategory[] = [
  'Todas',
  'Blusas',
  'Pantalones',
  'Vestidos',
  'Playa',
];

const SIZE_OPTIONS: { value: 'ALL' | GarmentSize; label: string }[] = [
  { value: 'ALL', label: 'Todas las tallas (M–XXL)' },
  { value: 'M', label: 'Talla M (40–42)' },
  { value: 'L', label: 'Talla L (44–46)' },
  { value: 'XL', label: 'Talla XL (48–50)' },
  { value: 'XXL', label: 'Talla XXL (52–54)' },
];

interface CatalogSectionProps {
  selectedCategory: GarmentCategory;
  onSelectCategory: (cat: GarmentCategory) => void;
  selectedSize: 'ALL' | GarmentSize;
  onSelectSize: (size: 'ALL' | GarmentSize) => void;
  onAddToCart: (product: Product, chosenSize: GarmentSize) => void;
  onCustomizeProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function CatalogSection({
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  onAddToCart,
  onCustomizeProduct,
  onQuickView,
}: CatalogSectionProps) {
  const [cardSizes, setCardSizes] = useState<Record<string, GarmentSize>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchCategory =
      selectedCategory === 'Todas' || product.category === selectedCategory;
    const matchSize =
      selectedSize === 'ALL' || product.sizes.includes(selectedSize);
    return matchCategory && matchSize;
  });

  const getActiveSizeForProduct = (product: Product): GarmentSize => {
    if (selectedSize !== 'ALL' && product.sizes.includes(selectedSize)) {
      return selectedSize;
    }
    return cardSizes[product.id] ?? 'L';
  };

  const handleQuickAdd = (product: Product) => {
    const size = getActiveSizeForProduct(product);
    onAddToCart(product, size);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section id="catalogo" className="py-16 lg:py-20 bg-[#FFF8F4]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Encabezado y Controles */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#B88A43]/30">
          <div className="shrink-0">
            <p className="text-[13px] font-semibold text-[#B88A43] tracking-wide mb-2">
              Colección Lista para Usar · M a XXL
            </p>
            <h2
              className="font-editorial text-[#750C24] font-semibold leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.35rem)' }}
            >
              Prendas Diseñadas para Realzar tu Figura
            </h2>
            <div className="w-20 h-1 bg-[#B88A43] mt-3 rounded-full" />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0">
            {/* Pestañas de Categoría */}
            <div
              role="tablist"
              aria-label="Filtrar prendas por categoría"
              className="flex items-center gap-1 p-1 rounded-lg bg-[#F3D9DF] border border-[#B88A43]/30 overflow-x-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(category)}
                    className={`px-3 py-2 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#750C24] ${
                      isActive
                        ? 'bg-[#292329] text-white shadow-xs'
                        : 'text-[#292329]/80 hover:text-[#292329] hover:bg-white/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Selector desplegable de talla */}
            <div className="relative flex items-center shrink-0">
              <SlidersHorizontal
                aria-hidden="true"
                className="w-4 h-4 text-[#B88A43] absolute left-3 pointer-events-none"
              />
              <select
                aria-label="Filtrar por talla disponible"
                value={selectedSize}
                onChange={(e) =>
                  onSelectSize(e.target.value as 'ALL' | GarmentSize)
                }
                className="w-full sm:w-auto pl-9 pr-8 py-2.5 rounded-lg bg-white border border-[#B88A43]/40 text-[13px] font-medium text-[#292329] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#750C24]"
              >
                {SIZE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Estado de filtro activo desde calculadora */}
        {selectedSize !== 'ALL' && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#F3D9DF] border border-[#B88A43]/40 text-[13px] text-[#292329]">
            <span>
              Mostrando prendas disponibles en{' '}
              <strong className="font-semibold text-[#750C24]">Talla {selectedSize}</strong>. Cada
              botón &ldquo;+ Agregar&rdquo; añadirá tu talla seleccionada.
            </span>
            <button
              type="button"
              onClick={() => onSelectSize('ALL')}
              className="text-[13px] font-semibold text-[#750C24] underline underline-offset-2 hover:text-[#5C081B] cursor-pointer"
            >
              Ver todas las tallas
            </button>
          </div>
        )}

        {/* Grid de 4 Columnas */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const activeSize = getActiveSizeForProduct(product);
            const isAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden border border-[#B88A43]/40 shadow-sm flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Fotografía + Etiqueta flotante de tallas disponibles */}
                <div
                  onClick={() => onQuickView(product)}
                  className="relative aspect-[4/3] bg-[#F3D9DF]/30 overflow-hidden border-b border-[#B88A43]/20 cursor-pointer"
                >
                  <ResilientImage
                    src={product.image}
                    alt={`${product.name} — ${product.textile}`}
                    fallbackTitle={product.name}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      product.imageClassName ?? 'object-top'
                    }`}
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs text-[11px] font-semibold text-[#750C24] tracking-wide shadow-xs border border-[#B88A43]/40">
                    {product.sizes.join(' • ')}
                  </div>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#292329]/85 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Ver medidas
                  </span>
                </div>

                {/* Contenido */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-semibold text-[#B88A43] leading-snug">
                      {product.textile}
                    </p>
                    <h3
                      onClick={() => onQuickView(product)}
                      className="font-editorial text-[21px] font-bold text-[#292329] hover:text-[#750C24] transition-colors leading-snug mt-1 cursor-pointer"
                    >
                      {product.name}
                    </h3>
                    <p className="text-[12.5px] text-[#292329]/75 leading-relaxed mt-1.5 line-clamp-2">
                      {product.fitNote}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#B88A43]/25">
                    {/* Precio + selector rápido de talla */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[18px] font-bold text-[#B88A43] tabular-nums">
                        ${product.price.toFixed(2)}
                      </span>

                      <div
                        role="group"
                        aria-label={`Seleccionar talla para ${product.name}`}
                        className="flex items-center gap-1"
                      >
                        {product.sizes.map((sz) => {
                          const chosen = activeSize === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => {
                                if (selectedSize !== 'ALL' && sz !== selectedSize) {
                                  onSelectSize('ALL');
                                }
                                setCardSizes((prev) => ({
                                  ...prev,
                                  [product.id]: sz,
                                }));
                              }}
                              className={`min-w-[28px] h-7 px-1.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                                chosen
                                  ? 'bg-[#750C24] text-white shadow-xs'
                                  : 'bg-[#FFF8F4] text-[#292329]/75 hover:bg-[#F3D9DF] border border-[#B88A43]/30'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Botones de Acción */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#750C24] ${
                          isAdded
                            ? 'bg-[#5C081B] text-white'
                            : 'bg-[#750C24] text-white hover:bg-[#5C081B]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                            <span>Agregado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" strokeWidth={2.25} />
                            <span>Agregar</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onCustomizeProduct(product)}
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-white border border-[#B88A43]/40 text-[#292329] text-[13px] font-semibold whitespace-nowrap hover:bg-[#F3D9DF] hover:border-[#750C24] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#750C24]"
                      >
                        <Scissors className="w-3.5 h-3.5 text-[#B88A43]" strokeWidth={1.75} />
                        <span>A Medida</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}