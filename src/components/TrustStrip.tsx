import { Ruler, Scissors, Truck, ShieldCheck } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: Ruler,
    title: 'Tallas Reales en cm (M–2X)',
    description: 'Patronaje pensado para siluetas latinas.',
  },
  {
    icon: Scissors,
    title: 'Atelier Personalizado',
    description: 'Elige escote, mangas, largo y tela.',
  },
  {
    icon: Truck,
    title: 'Envíos a Todo Ecuador',
    description: 'Entregas rápidas en Guayaquil y provincias.',
  },
  {
    icon: ShieldCheck,
    title: 'Ajuste Garantizado',
    description: 'Retoques incluidos tras la entrega.',
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Promesas de valor Fashion Gaesit"
      className="bg-[#FFF8F4] border-y border-[#B88A43]/30"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-white shadow-sm border border-[#B88A43]/30 lg:pr-4"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F3D9DF] text-[#750C24] flex items-center justify-center shrink-0 mt-0.5 border border-[#B88A43]/40">
                  <Icon className="w-5 h-5 text-[#750C24]" strokeWidth={1.75} />
                </div>
                <div>
                  <h2 className="font-sans text-[15px] font-semibold text-[#292329] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-[13.5px] text-[#292329]/75 leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
