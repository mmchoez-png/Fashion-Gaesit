const logoOriginal = "./assets/images/logo-fashion-gaesit.png";

interface BrandLogoProps {
  color?: string;
  textColor?: string;
  subtextColor?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function BrandLogo({
  textColor = '#292329',
  subtextColor = '#555555',
  className = '',
  size = 'md',
  showText = true,
}: BrandLogoProps) {
  const circleSize =
    size === 'sm'
      ? 'w-10 h-10 sm:w-12 sm:h-12'
      : size === 'lg'
        ? 'w-16 h-16 sm:w-20 sm:h-20'
        : 'w-11 h-11 sm:w-16 sm:h-16';

  return (
    <div className={`flex items-center gap-2 sm:gap-3.5 group cursor-pointer min-w-0 ${className}`}>
      <div
        className={`${circleSize} rounded-full overflow-hidden bg-white border-2 border-[#B88A43]/70 shadow-sm p-1 sm:p-1.5 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
      >
        <img
          src={logoOriginal}
          alt="Fashion Gaesit"
          className="w-full h-full object-contain contrast-125 brightness-105 mix-blend-multiply"
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-tight min-w-0">
          <span
            className="font-editorial text-[16px] sm:text-[22px] font-bold tracking-tight whitespace-nowrap"
            style={{ color: textColor }}
          >
            Fashion Gaesit
          </span>
          <span
            className="hidden min-[430px]:block text-[10px] sm:text-[11px] font-medium tracking-widest uppercase whitespace-nowrap"
            style={{ color: subtextColor }}
          >
            Atelier &amp; Tallas Reales
          </span>
        </div>
      )}
    </div>
  );
}