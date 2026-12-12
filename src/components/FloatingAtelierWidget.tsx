import { useState } from 'react';
import { MessageCircle, X, MapPin, Ruler, Sparkles, CalendarCheck } from 'lucide-react';

interface FloatingAtelierWidgetProps {
  onOpenCalculator: () => void;
  onOpenAtelier: () => void;
  onOpenModista: () => void;
}

export function FloatingAtelierWidget({
  onOpenCalculator,
  onOpenAtelier,
  onOpenModista,
}: FloatingAtelierWidgetProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-80 bg-[#FFF8F4] rounded-2xl border border-[#B88A43]/60 shadow-2xl overflow-hidden">
          <div className="bg-[#750C24] text-white p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#F3D9DF]">
                Asesoría Personalizada
              </p>
              <h4 className="font-editorial text-lg font-bold leading-tight">
                Atelier Fashion Gaesit
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar panel de asesoría"
              className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs text-[#292329]">
            <p className="leading-relaxed text-[#292329]/80">
              ¿Dudas con tu talla M–XXL o deseas agendar cita de toma de medidas en Guayaquil?
            </p>

            <div className="p-3 rounded-xl bg-white border border-[#B88A43]/30 space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#750C24]">
                <MapPin className="w-3.5 h-3.5 text-[#B88A43]" />
                <span>Colinas de la Alborada, Guayaquil</span>
              </div>
              <p className="text-[11.5px] text-[#292329]/70 pl-5">
                Lunes a Sábado · 09h30 – 18h30
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenCalculator();
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F3D9DF] text-[#750C24] font-semibold hover:bg-[#750C24] hover:text-white transition-colors cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Calcular Talla</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenAtelier();
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white border border-[#B88A43]/40 text-[#292329] font-semibold hover:bg-[#F3D9DF] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B88A43]" />
                <span>Cotizar Diseño</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModista();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#292329] text-white font-semibold hover:bg-[#750C24] transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-[#B88A43]" />
              <span>Hablar con la Modista / Agendar Cita</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Asesoría y Taller"
        className="inline-flex items-center justify-center sm:gap-2.5 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-[#292329] text-white border border-[#B88A43]/70 shadow-lg hover:bg-[#750C24] transition-all cursor-pointer group"
      >
        <span className="hidden sm:inline-block w-2.5 h-2.5 rounded-full bg-[#B88A43] animate-pulse" />
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#B88A43] group-hover:text-white" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          Asesoría &amp; Taller
        </span>
      </button>
    </div>
  );
}