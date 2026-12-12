import { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateAtelier: () => void;
}

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Tienda M–XXL', href: '#catalogo' },
  { label: 'Atelier a Medida', href: '#atelier' },
  { label: 'Guía de Tallas', href: '#calculadora' },
  { label: 'Asesoría & Blog', href: '#asesoria' },
];

export function Navbar({
  cartCount,
  onOpenCart,
  onNavigateAtelier,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8F4]/95 backdrop-blur-md border-b border-[#B88A43]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#inicio"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#750C24] rounded-md"
        >
          <BrandLogo color="#750C24" textColor="#292329" subtextColor="#666666" size="md" />
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#292329]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#750C24] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#750C24] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#750C24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Bag Counter + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir bolsa de compras (${cartCount} artículos)`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#B88A43]/30 bg-white text-[#292329] hover:border-[#750C24] hover:bg-[#F3D9DF]/40 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#750C24]"
          >
            <ShoppingBag className="w-5 h-5 text-[#292329]" strokeWidth={1.75} />
            <span
              className={`absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 rounded-full text-[11px] font-semibold tabular-nums flex items-center justify-center transition-transform duration-150 ${
                cartCount > 0
                  ? 'bg-[#750C24] text-white scale-100'
                  : 'bg-[#292329]/15 text-[#292329] scale-95'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onNavigateAtelier}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#750C24] text-white text-[13px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#5C081B] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#750C24]"
          >
            Diseñar a Medida
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#B88A43]/30 bg-white text-[#292329] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B88A43]/20 bg-[#FFF8F4] px-4 py-4 space-y-2">
          <nav aria-label="Menú móvil" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#292329] hover:bg-[#F3D9DF]/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#B88A43]/20">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateAtelier();
              }}
              className="w-full py-3 px-4 rounded-lg bg-[#750C24] text-white text-sm font-semibold text-center cursor-pointer hover:bg-[#5C081B]"
            >
              Diseñar a Medida
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
