import { useEffect, useState } from 'react';
import {
  ATELIER_GARMENTS,
  ATELIER_MEASUREMENT_MODES,
  ATELIER_TEXTILES,
  HERO_IMAGES,
  type AtelierGarmentType,
  type CartItem,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Check, Sparkles, Clock, Scissors, UserCheck } from 'lucide-react';

interface AtelierSectionProps {
  preselectedType: AtelierGarmentType;
  preselectedTextile?: string | null;
  prefilledMeasurements?: { bust: number; waist: number; hip: number } | null;
  onAddBespokeToCart: (item: CartItem) => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Elige la Prenda y el Corte',
    description:
      'Selecciona blusa, pantalón, vestido o traje de baño y define escote, tipo de manga y largo ideal para tu silueta.',
  },
  {
    number: '02',
    title: 'Selecciona Tela y Medidas',
    description:
      'Elige entre lino orgánico, viscosa fresca, crepé satinado o licra UV 50+ y registra tus medidas en cm o agenda tu cita.',
  },
  {
    number: '03',
    title: 'Confección y Entrega Garantizada',
    description:
      'Patronamos y cosemos tu prenda en Guayaquil en 3 a 5 días hábiles, con reajuste posterior incluido sin costo.',
  },
];

export function AtelierSection({
  preselectedType,
  preselectedTextile,
  prefilledMeasurements,
  onAddBespokeToCart,
}: AtelierSectionProps) {
  const { clientProfile } = useStore();

  const [garmentType, setGarmentType] =
    useState<AtelierGarmentType>(preselectedType);
  const [textileName, setTextileName] = useState<string>(
    ATELIER_TEXTILES[0].name
  );
  const [cutDetail, setCutDetail] = useState<string>(
    ATELIER_GARMENTS[0].cuts[0]
  );
  const [measureMode, setMeasureMode] = useState<'web' | 'cita' | 'video'>(
    'web'
  );
  const [bustCm, setBustCm] = useState<string>(() =>
    clientProfile ? String(clientProfile.bust) : '104'
  );
  const [waistCm, setWaistCm] = useState<string>(() =>
    clientProfile ? String(clientProfile.waist) : '88'
  );
  const [hipCm, setHipCm] = useState<string>(() =>
    clientProfile ? String(clientProfile.hip) : '114'
  );
  const [notes, setNotes] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    setGarmentType(preselectedType);
    const found = ATELIER_GARMENTS.find((g) => g.type === preselectedType);
    if (found) {
      setCutDetail(found.cuts[0]);
      if (preselectedType === 'Traje de Baño') {
        setTextileName('Licra UV 50+');
      }
    }
  }, [preselectedType]);

  useEffect(() => {
    if (preselectedTextile) {
      setTextileName(preselectedTextile);
    }
  }, [preselectedTextile]);

  useEffect(() => {
    if (prefilledMeasurements) {
      setBustCm(String(prefilledMeasurements.bust));
      setWaistCm(String(prefilledMeasurements.waist));
      setHipCm(String(prefilledMeasurements.hip));
    } else if (clientProfile) {
      setBustCm(String(clientProfile.bust));
      setWaistCm(String(clientProfile.waist));
      setHipCm(String(clientProfile.hip));
    }
  }, [prefilledMeasurements, clientProfile]);

  const currentGarment =
    ATELIER_GARMENTS.find((g) => g.type === garmentType) ?? ATELIER_GARMENTS[0];
  const currentTextile =
    ATELIER_TEXTILES.find((t) => t.name === textileName) ?? ATELIER_TEXTILES[0];
  const currentMode =
    ATELIER_MEASUREMENT_MODES.find((m) => m.id === measureMode) ??
    ATELIER_MEASUREMENT_MODES[0];

  const estimatedPrice =
    currentGarment.basePrice + currentTextile.delta + currentMode.delta;

  const handleRequestBespoke = (e: React.FormEvent) => {
    e.preventDefault();

    const measureText =
      measureMode === 'web'
        ? `Medidas: Busto ${bustCm || '—'} cm / Cintura ${waistCm || '—'} cm / Cadera ${hipCm || '—'} cm`
        : currentMode.label;

    const bespokeDetails = [
      `Corte: ${cutDetail}`,
      `Textil: ${currentTextile.name}`,
      measureText,
      notes.trim() ? `Nota: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' · ');

    const item: CartItem = {
      id: `atelier-${garmentType}-${Date.now()}`,
      name: `${garmentType} (A Medida)`,
      price: estimatedPrice,
      quantity: 1,
      sizeLabel: 'Patronaje Personalizado',
      image: HERO_IMAGES.atelier,
      isBespoke: true,
      bespokeDetails,
    };

    onAddBespokeToCart(item);
    setSubmittedSuccess(true);
    window.setTimeout(() => setSubmittedSuccess(false), 3000);
  };

  return (
    <section id="atelier" className="py-16 lg:py-22 bg-[#F3D9DF]/60 border-y border-[#B88A43]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-[13px] font-semibold text-[#B88A43] tracking-wide mb-2">
            Confección Artesanal en Guayaquil
          </p>
          <h2
            className="font-editorial text-[#750C24] font-semibold leading-tight text-balance"
            style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}
          >
            Crea tu Prenda a Medida en 3 Pasos
          </h2>
          <div className="w-20 h-1 bg-[#B88A43] mt-3 rounded-full" />
          <p className="text-[15.5px] text-[#292329]/80 leading-relaxed mt-3">
            Diseñamos un patrón exclusivo para tus proporciones reales, eligiendo
            cada detalle junto a nuestras modistas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna Izquierda: 3 Tarjetas Numeradas con borde izquierdo dorado */}
          <div className="lg:col-span-5 space-y-4">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-xl p-6 border border-[#B88A43]/40 border-l-4 border-l-[#B88A43] shadow-sm flex items-start gap-4"
              >
                <span className="font-editorial text-[36px] font-bold leading-none text-[#B88A43] tabular-nums shrink-0 pt-0.5">
                  {step.number}.
                </span>
                <div>
                  <h3 className="font-editorial text-[22px] font-bold text-[#292329] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[#292329]/75 leading-relaxed mt-1.5">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="rounded-xl bg-white border border-[#B88A43]/40 p-5 flex items-center gap-3.5 shadow-sm">
              <Clock className="w-5 h-5 text-[#B88A43] shrink-0" strokeWidth={1.75} />
              <p className="text-[13.5px] text-[#292329]/85 leading-snug">
                <strong className="font-semibold text-[#292329]">
                  Tiempo estimado de taller:
                </strong>{' '}
                {currentGarment.days} desde la confirmación de tus medidas.
              </p>
            </div>
          </div>

          {/* Columna Derecha: Cotizador Rápido Interactivo */}
          <form
            onSubmit={handleRequestBespoke}
            className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#B88A43]/40 shadow-sm space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#B88A43]/30">
              <div>
                <h3 className="font-editorial text-[25px] font-bold text-[#292329]">
                  Cotizador Rápido Interactivo
                </h3>
                <p className="text-[13px] text-[#292329]/70">
                  Personaliza tu diseño y visualiza el valor en tiempo real
                </p>
              </div>
              <Scissors className="w-5 h-5 text-[#B88A43]" strokeWidth={1.75} />
            </div>

            {/* 1. Tipo de Prenda */}
            <div>
              <label className="block text-[13px] font-semibold text-[#292329] mb-2.5">
                1. Tipo de Prenda
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ATELIER_GARMENTS.map((item) => {
                  const selected = garmentType === item.type;
                  return (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => {
                        setGarmentType(item.type);
                        setCutDetail(item.cuts[0]);
                      }}
                      className={`px-3 py-2.5 rounded-lg text-[13px] font-medium text-center transition-colors cursor-pointer border ${
                        selected
                          ? 'bg-[#750C24] text-white border-[#750C24]'
                          : 'bg-[#FFF8F4] text-[#292329] border-[#B88A43]/40 hover:border-[#750C24]'
                      }`}
                    >
                      {item.type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Textil Preferido & 3. Detalle de Corte */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="atelier-textile"
                  className="block text-[13px] font-semibold text-[#292329] mb-2"
                >
                  2. Textil Preferido
                </label>
                <select
                  id="atelier-textile"
                  value={textileName}
                  onChange={(e) => setTextileName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[14px] text-[#292329] font-medium focus-visible:outline-2 focus-visible:outline-[#750C24]"
                >
                  {ATELIER_TEXTILES.map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name}{' '}
                      {t.delta > 0 ? `(+$${t.delta})` : '(Incluido)'}
                    </option>
                  ))}
                </select>
                <p className="text-[12px] text-[#292329]/65 mt-1.5">
                  {currentTextile.description}
                </p>
              </div>

              <div>
                <label
                  htmlFor="atelier-cut"
                  className="block text-[13px] font-semibold text-[#292329] mb-2"
                >
                  3. Detalle de Corte y Escote
                </label>
                <select
                  id="atelier-cut"
                  value={cutDetail}
                  onChange={(e) => setCutDetail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[14px] text-[#292329] font-medium focus-visible:outline-2 focus-visible:outline-[#750C24]"
                >
                  {currentGarment.cuts.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <p className="text-[12px] text-[#292329]/65 mt-1.5">
                  Incluye ajuste de largo según tu estatura.
                </p>
              </div>
            </div>

            {/* 4. Modalidad de Medidas */}
            <div>
              <label className="block text-[13px] font-semibold text-[#292329] mb-2.5">
                4. Modalidad de Medidas
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ATELIER_MEASUREMENT_MODES.map((mode) => {
                  const active = measureMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setMeasureMode(mode.id)}
                      className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F3D9DF] border-[#750C24] text-[#750C24]'
                          : 'bg-[#FFF8F4] border-[#B88A43]/40 text-[#292329]/85 hover:border-[#750C24]'
                      }`}
                    >
                      <span className="block text-[13px] font-semibold leading-snug">
                        {mode.label}
                      </span>
                      <span className="block text-[11.5px] text-[#292329]/65 mt-1">
                        {mode.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Medidas rápidas si elige Web */}
            {measureMode === 'web' && (
              <div className="p-4 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/30 space-y-2.5">
                {clientProfile && (
                  <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#750C24]">
                    <UserCheck className="w-3.5 h-3.5" />
                    Medidas guardadas de {clientProfile.name} aplicadas automáticamente
                  </p>
                )}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="atelier-bust"
                      className="block text-[12px] font-semibold text-[#292329] mb-1"
                    >
                      Busto (cm)
                    </label>
                    <input
                      id="atelier-bust"
                      type="number"
                      min={75}
                      max={160}
                      value={bustCm}
                      onChange={(e) => setBustCm(e.target.value)}
                      className="w-full px-3 py-2 rounded-md bg-white border border-[#B88A43]/40 text-[14px] text-[#292329] tabular-nums focus-visible:outline-2 focus-visible:outline-[#750C24]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="atelier-waist"
                      className="block text-[12px] font-semibold text-[#292329] mb-1"
                    >
                      Cintura (cm)
                    </label>
                    <input
                      id="atelier-waist"
                      type="number"
                      min={60}
                      max={150}
                      value={waistCm}
                      onChange={(e) => setWaistCm(e.target.value)}
                      className="w-full px-3 py-2 rounded-md bg-white border border-[#B88A43]/40 text-[14px] text-[#292329] tabular-nums focus-visible:outline-2 focus-visible:outline-[#750C24]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="atelier-hip"
                      className="block text-[12px] font-semibold text-[#292329] mb-1"
                    >
                      Cadera (cm)
                    </label>
                    <input
                      id="atelier-hip"
                      type="number"
                      min={85}
                      max={170}
                      value={hipCm}
                      onChange={(e) => setHipCm(e.target.value)}
                      className="w-full px-3 py-2 rounded-md bg-white border border-[#B88A43]/40 text-[14px] text-[#292329] tabular-nums focus-visible:outline-2 focus-visible:outline-[#750C24]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Nota opcional */}
            <div>
              <label
                htmlFor="atelier-notes"
                className="block text-[13px] font-semibold text-[#292329] mb-1.5"
              >
                Preferencia de color o estatura (opcional)
              </label>
              <input
                id="atelier-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Color terracota suave, mido 1.62 m y prefiero largo bajo la rodilla"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[14px] text-[#292329] placeholder:text-[#292329]/45 focus-visible:outline-2 focus-visible:outline-[#750C24]"
              />
            </div>

            {/* Precio Estimado en Vivo + CTA */}
            <div className="pt-4 border-t border-[#B88A43]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-[12px] font-medium text-[#292329]/70">
                  Precio estimado con confección y reajuste
                </span>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="font-editorial text-[34px] font-bold text-[#B88A43] tabular-nums leading-none">
                    ${estimatedPrice.toFixed(2)}
                  </span>
                  <span className="text-[12.5px] font-medium text-[#750C24]">
                    Entrega en {currentGarment.days}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#750C24] ${
                  submittedSuccess
                    ? 'bg-[#5C081B] text-white'
                    : 'bg-[#750C24] text-white hover:bg-[#5C081B]'
                }`}
              >
                {submittedSuccess ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                    <span>Diseño añadido a tu bolsa</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#B88A43]" strokeWidth={1.75} />
                    <span>Solicitar Diseño a Medida</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}