const logoOriginal = "./assets/images/logo-fashion-gaesit.png";

interface BrandLogoProps {
  color?: string; // e.g. #750C24 or #FFFFFF
  textColor?: string; // e.g. #292329 or #FFFFFF
  subtextColor?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({
  textColor = '#292329',
  subtextColor = '#555555',
  className = '',
  size = 'md',
}: BrandLogoProps) {
  const circleSize = size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-20 h-20' : 'w-16 h-16';

  return (
    <div className={`flex items-center gap-2 sm:gap-3.5 group cursor-pointer ${className}`}>
      {/* Sello circular sin recuadro interior */}
      <div
        className={`${circleSize} rounded-full overflow-hidden bg-white border-2 border-[#B88A43]/70 shadow-sm p-1.5 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
      >
        <img
          src={logoOriginal}
          alt="Fashion Gaesit"
          className="w-full h-full object-contain contrast-125 brightness-105 mix-blend-multiply"
        />
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className="font-editorial text-[17px] sm:text-[22px] font-bold tracking-tight whitespace-nowrap"
          style={{ color: textColor }}
        >
          Fashion Gaesit
        </span>
        <span
          className="text-[11px] font-medium tracking-widest uppercase whitespace-nowrap"
          style={{ color: subtextColor }}
        >
          Atelier &amp; Tallas Reales
        </span>
      </div>
    </div>
  );
}
