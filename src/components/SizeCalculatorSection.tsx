import { useState, useEffect } from 'react';
import {
  calculateRecommendedSize,
  SIZE_CHART,
  type GarmentSize,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Ruler, ArrowRight, CheckCircle2, BookmarkCheck } from 'lucide-react';

interface SizeCalculatorSectionProps {
  onApplySizeFilter: (
    size: GarmentSize,
    measurements: { bust: number; waist: number; hip: number }
  ) => void;
  onBookCustomMeasurements: (measurements: {
    bust: number;
    waist: number;
    hip: number;
  }) => void;
}

export function SizeCalculatorSection({
  onApplySizeFilter,
  onBookCustomMeasurements,
}: SizeCalculatorSectionProps) {
  const { clientProfile, saveClientProfile } = useStore();

  const [bust, setBust] = useState<string>(() =>
    clientProfile ? String(clientProfile.bust) : '105'
  );
  const [waist, setWaist] = useState<string>(() =>
    clientProfile ? String(clientProfile.waist) : '89'
  );
  const [hip, setHip] = useState<string>(() =>
    clientProfile ? String(clientProfile.hip) : '115'
  );
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState(() =>
    calculateRecommendedSize(
      clientProfile ? clientProfile.bust : 105,
      clientProfile ? clientProfile.waist : 89,
      clientProfile ? clientProfile.hip : 115
    )
  );
  const [activeMeasurements, setActiveMeasurements] = useState({
    bust: clientProfile ? clientProfile.bust : 105,
    waist: clientProfile ? clientProfile.waist : 89,
    hip: clientProfile ? clientProfile.hip : 115,
  });

  useEffect(() => {
    if (clientProfile) {
      setBust(String(clientProfile.bust));
      setWaist(String(clientProfile.waist));
      setHip(String(clientProfile.hip));
      setActiveMeasurements({
        bust: clientProfile.bust,
        waist: clientProfile.waist,
        hip: clientProfile.hip,
      });
      setResult(
        calculateRecommendedSize(
          clientProfile.bust,
          clientProfile.waist,
          clientProfile.hip
        )
      );
    }
  }, [clientProfile]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const b = Number(bust);
    const w = Number(waist);
    const h = Number(hip);

    if (
      Number.isNaN(b) ||
      Number.isNaN(w) ||
      Number.isNaN(h) ||
      b < 70 ||
      b > 170 ||
      w < 55 ||
      w > 160 ||
      h < 80 ||
      h > 180
    ) {
      setError(
        'Ingresa medidas reales en centímetros (Busto 70–170 cm, Cintura 55–160 cm, Cadera 80–180 cm).'
      );
      return;
    }

    setError(null);
    setActiveMeasurements({ bust: b, waist: w, hip: h });
    setResult(calculateRecommendedSize(b, w, h));
  };

  const handleQuickSaveProfile = () => {
    saveClientProfile({
      name: clientProfile?.name || 'Clienta Fashion Gaesit',
      phone: clientProfile?.phone || '',
      bust: activeMeasurements.bust,
      waist: activeMeasurements.waist,
      hip: activeMeasurements.hip,
      recommendedSize: result.size,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <section id="calculadora" className="py-16 lg:py-20 bg-[#FFF8F4]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-2xl bg-[#750C24] text-white p-6 sm:p-10 lg:p-12 shadow-xl border border-[#B88A43]/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Izquierda: Campos numéricos en cm + botón */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#B88A43] mb-2">
                  <Ruler className="w-5 h-5 text-[#B88A43]" strokeWidth={2} />
                  <span className="text-white">Guía de Tallas Reales en Centímetros</span>
                </p>
                <h2
                  className="font-editorial text-white font-semibold leading-tight text-balance"
                  style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
                >
                  Calcula tu talla ideal antes de comprar
                </h2>
                <p className="text-[14.5px] text-white/85 leading-relaxed mt-2.5 max-w-[48ch]">
                  Nuestros moldes están calibrados en centímetros para cuerpos
                  latinos reales. Ingresa tus tres medidas principales y descubre
                  tu calce perfecto.
                </p>
              </div>

              <form onSubmit={handleCalculate} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label
                      htmlFor="calc-bust"
                      className="block text-[13px] font-medium text-white mb-1.5"
                    >
                      Busto (cm)
                    </label>
                    <input
                      id="calc-bust"
                      type="number"
                      min={70}
                      max={170}
                      value={bust}
                      onChange={(e) => setBust(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-lg bg-white text-[#292329] text-[15px] font-semibold tabular-nums border border-[#B88A43]/50 focus-visible:outline-2 focus-visible:outline-[#B88A43]"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-waist"
                      className="block text-[13px] font-medium text-white mb-1.5"
                    >
                      Cintura (cm)
                    </label>
                    <input
                      id="calc-waist"
                      type="number"
                      min={55}
                      max={160}
                      value={waist}
                      onChange={(e) => setWaist(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-lg bg-white text-[#292329] text-[15px] font-semibold tabular-nums border border-[#B88A43]/50 focus-visible:outline-2 focus-visible:outline-[#B88A43]"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-hip"
                      className="block text-[13px] font-medium text-white mb-1.5"
                    >
                      Cadera (cm)
                    </label>
                    <input
                      id="calc-hip"
                      type="number"
                      min={80}
                      max={180}
                      value={hip}
                      onChange={(e) => setHip(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-lg bg-white text-[#292329] text-[15px] font-semibold tabular-nums border border-[#B88A43]/50 focus-visible:outline-2 focus-visible:outline-[#B88A43]"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-[13px] text-white bg-[#5C081B] border border-[#B88A43] rounded-lg px-3.5 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-white text-[#750C24] text-[14px] font-semibold hover:bg-[#F3D9DF] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Calcular Mi Talla Ideal
                </button>
              </form>
            </div>

            {/* Derecha: Tarjeta blanca de resultado dinámico */}
            <div className="lg:col-span-6 bg-white text-[#292329] rounded-xl p-6 sm:p-8 shadow-md border border-[#B88A43]/40">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#B88A43]/30">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#750C24]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88A43]" strokeWidth={2} />
                    <span>Resultado Recomendado</span>
                  </span>
                  <h3 className="font-editorial text-[32px] sm:text-[36px] font-bold text-[#292329] leading-tight mt-1">
                    {result.row.label}
                  </h3>
                </div>

                <div className="px-4 py-2 rounded-lg bg-[#750C24] text-white text-center shrink-0 shadow-xs border border-[#B88A43]/40">
                  <span className="block text-[11px] font-medium opacity-90">
                    Talla
                  </span>
                  <span className="font-editorial text-[26px] font-bold leading-none">
                    {result.size}
                  </span>
                </div>
              </div>

              <p className="text-[14px] text-[#292329]/85 leading-relaxed mt-4">
                {result.customFitNote}
              </p>

              {/* Tabla compacta de referencia en cm */}
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-[12.5px] border-collapse">
                  <thead>
                    <tr className="border-b border-[#B88A43]/30 text-[#292329]/70">
                      <th className="py-2 pr-3 font-semibold">Talla</th>
                      <th className="py-2 pr-3 font-semibold">Busto (cm)</th>
                      <th className="py-2 pr-3 font-semibold">Cintura (cm)</th>
                      <th className="py-2 font-semibold">Cadera (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {SIZE_CHART.map((row) => {
                      const isCurrent = row.size === result.size;
                      return (
                        <tr
                          key={row.size}
                          className={`border-b border-[#B88A43]/20 ${
                            isCurrent
                              ? 'bg-[#F3D9DF]/70 font-semibold text-[#750C24]'
                              : 'text-[#292329]/75'
                          }`}
                        >
                          <td className="py-2 pr-3">{row.size}</td>
                          <td className="py-2 pr-3">
                            {row.bust[0]}–{row.bust[1]}
                          </td>
                          <td className="py-2 pr-3">
                            {row.waist[0]}–{row.waist[1]}
                          </td>
                          <td className="py-2">
                            {row.hip[0]}–{row.hip[1]}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Acciones directas */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onApplySizeFilter(result.size, activeMeasurements)
                  }
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#750C24] text-white text-[13px] font-semibold hover:bg-[#5C081B] transition-colors cursor-pointer"
                >
                  <span>Filtrar Talla {result.size}</span>
                  <ArrowRight className="w-4 h-4 text-[#B88A43]" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={handleQuickSaveProfile}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/50 text-[#750C24] text-[13px] font-semibold hover:bg-[#F3D9DF] transition-colors cursor-pointer"
                >
                  <BookmarkCheck className="w-4 h-4" />
                  <span>Guardar medidas en perfil</span>
                </button>

                {result.suggestAtelier && (
                  <button
                    type="button"
                    onClick={() =>
                      onBookCustomMeasurements(activeMeasurements)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-white border border-[#B88A43]/50 text-[#292329] text-[13px] font-semibold hover:bg-[#F3D9DF] transition-colors cursor-pointer"
                  >
                    <span>Usar en Atelier</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}