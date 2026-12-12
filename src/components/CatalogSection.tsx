import { useState } from 'react';
import {
  PRODUCTS,
  type GarmentCategory,
  type GarmentSize,
  type Product,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { useStore } from '../context/StoreContext';
import {
  Plus,
  Scissors,
  Check,
  SlidersHorizontal,
  Heart,
  Search,
  Layers,
  X,
} from 'lucide-react';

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

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  selectedCategory: GarmentCategory;
  onSelectCategory: (cat: GarmentCategory) => void;
  selectedSize: 'ALL' | GarmentSize;
  onSelectSize: (size: 'ALL' | GarmentSize) => void;
  onAddToCart: (product: Product, chosenSize: GarmentSize) => void;
  onCustomizeProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenFabricSwatches: () => void;
}

export function CatalogSection({
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  onAddToCart,
  onCustomizeProduct,
  onQuickView,
  onOpenFabricSwatches,
}: CatalogSectionProps) {
  const { wishlistIds, toggleWishlist, productOverrides } = useStore();

  const effectiveProducts: Product[] = PRODUCTS.map((p) => {
    const override = productOverrides[p.id];
    if (!override) return p;
    return {
      ...p,
      price: override.price ?? p.price,
      sizes: override.sizes && override.sizes.length > 0 ? override.sizes : p.sizes,
    };
  });

  const [cardSizes, setCardSizes] = useState<Record<string, GarmentSize>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = effectiveProducts.filter((product) => {
    const matchCategory =
      selectedCategory === 'Todas' || product.category === selectedCategory;
    const matchSize =
      selectedSize === 'ALL' || product.sizes.includes(selectedSize);
    const matchFav = !onlyFavorites || wishlistIds.includes(product.id);
    const matchSearch =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.textile.toLowerCase().includes(normalizedQuery) ||
      product.fitNote.toLowerCase().includes(normalizedQuery);

    return matchCategory && matchSize && matchFav && matchSearch;
  }).sort((a, b) => {
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'price-desc') return b.price - a.price;
    return 0;
  });

  const getActiveSizeForProduct = (product: Product): GarmentSize => {
    if (selectedSize !== 'ALL' && product.sizes.includes(selectedSize)) {
      return selectedSize;
    }
    return cardSizes[product.id] && product.sizes.includes(cardSizes[product.id]) ? cardSizes[product.id] : (product.sizes[0] ?? 'L');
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
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-6 border-b border-[#B88A43]/30">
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
              className="flex items-center gap-1 p-1 rounded-lg bg-[#F3D9DF] border border-[#B88A43]/30 flex-wrap no-scrollbar"
            >
              {CATEGORIES.map((category) => {
                const isActive = !onlyFavorites && selectedCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setOnlyFavorites(false);
                      onSelectCategory(category);
                    }}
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

              <button
                type="button"
                onClick={() => setOnlyFavorites((prev) => !prev)}
                className={`px-3 py-2 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer inline-flex items-center gap-1.5 ${
                  onlyFavorites
                    ? 'bg-[#750C24] text-white shadow-xs'
                    : 'text-[#750C24] hover:bg-white/70'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-white' : 'fill-[#750C24]/20'}`}
                />
                <span>Favoritos ({wishlistIds.length})</span>
              </button>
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

        {/* Barra secundaria: Buscador + Ordenamiento + Muestrario Interactivo de Telas */}
        <div className="mt-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#292329]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar prenda o tela (ej. lino, viscosa, tiro alto, playa)..."
              className="w-full pl-10 pr-8 py-2.5 rounded-lg bg-white border border-[#B88A43]/35 text-[13px] text-[#292329] placeholder:text-[#292329]/45 focus-visible:outline-2 focus-visible:outline-[#750C24]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#292329]/45 hover:text-[#750C24] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Ordenar catálogo"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="px-3.5 py-2.5 rounded-lg bg-white border border-[#B88A43]/35 text-[13px] font-medium text-[#292329] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#750C24]"
            >
              <option value="featured">Ordenar: Destacados del Atelier</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
            </select>

            <button
              type="button"
              onClick={onOpenFabricSwatches}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#B88A43] text-[#750C24] text-[13px] font-semibold hover:bg-[#F3D9DF]/60 transition-colors cursor-pointer shadow-2xs"
            >
              <Layers className="w-4 h-4 text-[#B88A43]" />
              <span>Muestrario de Telas</span>
            </button>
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

        {/* Estado vacío si no hay resultados */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 text-center py-14 px-6 bg-white rounded-2xl border border-[#B88A43]/30 space-y-3">
            <p className="font-editorial text-[24px] font-semibold text-[#292329]">
              {onlyFavorites
                ? 'Aún no tienes prendas guardadas en Favoritos'
                : 'No encontramos prendas con ese filtro'}
            </p>
            <p className="text-[13.5px] text-[#292329]/70 max-w-md mx-auto">
              {onlyFavorites
                ? 'Haz clic en el corazón de cualquier prenda para guardarla en tu lista de deseos.'
                : 'Prueba limpiando el buscador o seleccionando todas las categorías y tallas.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyFavorites(false);
                setSearchQuery('');
                onSelectCategory('Todas');
                onSelectSize('ALL');
              }}
              className="px-5 py-2.5 rounded-lg bg-[#750C24] text-white text-[13px] font-semibold hover:bg-[#5C081B] cursor-pointer"
            >
              Restablecer filtros del catálogo
            </button>
          </div>
        ) : (
          /* Grid de 4 Columnas */
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const activeSize = getActiveSizeForProduct(product);
              const isAdded = justAddedId === product.id;
              const isFav = wishlistIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-xl overflow-hidden border border-[#B88A43]/40 shadow-sm flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Fotografía + Etiqueta flotante + Botón Favoritos */}
                  <div className="relative aspect-[4/3] bg-[#F3D9DF]/30 overflow-hidden border-b border-[#B88A43]/20">
                    <div
                      onClick={() => onQuickView(product)}
                      className="w-full h-full cursor-pointer"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={`${product.name} — ${product.textile}`}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          product.imageClassName ?? 'object-top'
                        }`}
                      />
                    </div>

                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs text-[11px] font-semibold text-[#750C24] tracking-wide shadow-xs border border-[#B88A43]/40 pointer-events-none">
                      {product.sizes.join(' • ')}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id, product.name);
                      }}
                      aria-label={
                        isFav
                          ? `Quitar ${product.name} de favoritos`
                          : `Guardar ${product.name} en favoritos`
                      }
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs border ${
                        isFav
                          ? 'bg-[#750C24] text-white border-[#750C24] scale-105'
                          : 'bg-white/95 text-[#292329]/75 border-[#B88A43]/35 hover:text-[#750C24] hover:scale-105'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`}
                      />
                    </button>

                    <span
                      onClick={() => onQuickView(product)}
                      className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#292329]/85 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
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
        )}
      </div>
    </section>
  );
}