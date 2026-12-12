import { useState } from 'react';
import {
  X,
  Sparkles,
  Droplets,
  Wind,
  Sun,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export interface FabricSwatch {
  id: string;
  atelierName: string;
  title: string;
  composition: string;
  weight: string;
  drape: string;
  climateRating: string;
  swatchHex: string;
  accentHex: string;
  idealFor: string[];
  careInstructions: string;
  description: string;
}

const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: 'lino-organico',
    atelierName: 'Lino Orgánico',
    title: 'Lino Orgánico Lavado 100%',
    composition: '100% Fibra natural de lino europeo prelavado',
    weight: '165 g/m² · Ligero con cuerpo',
    drape: 'Estructurada suave, no se pega al cuerpo',
    climateRating: 'Ideal para calor húmedo de Guayaquil (Transpirabilidad 5/5)',
    swatchHex: '#E5D7C3',
    accentHex: '#8C6D46',
    idealFor: ['Blusas envolventes', 'Pantalones palazzo', 'Conjuntos de día'],
    careInstructions: 'Lavar a mano o ciclo delicado en agua fría; planchar ligeramente húmedo.',
    description:
      'Textura noble con caída fresca que suaviza con cada lavada. Regula la temperatura corporal y aporta un acabado editorial natural sin transparentar.',
  },
  {
    id: 'viscosa-fresca',
    atelierName: 'Viscosa Fresca',
    title: 'Viscosa Fluida de Caída Seda',
    composition: '96% Viscosa vegetal certificada · 4% Elastano suave',
    weight: '140 g/m² · Ultraligera y fresca',
    drape: 'Fluida con movimiento envolvente',
    climateRating: 'Frescura inmediata al tacto (Transpirabilidad 5/5)',
    swatchHex: '#D99B95',
    accentHex: '#750C24',
    idealFor: ['Vestidos midi', 'Blusas manga mariposa', 'Faldas con vuelo'],
    careInstructions: 'Lavar en ciclo suave dentro de bolsa de malla y secar colgado a la sombra.',
    description:
      'Acompaña las curvas sin marcar zonas sensibles, ofreciendo una sensación sedosa y fresca perfecta para jornadas largas en clima cálido.',
  },
  {
    id: 'crepe-satinado',
    atelierName: 'Crepé Satinado',
    title: 'Crepé Satinado de Alta Costura',
    composition: '92% Poliéster microfibra mate · 8% Spandex bidireccional',
    weight: '210 g/m² · Caída pesada elegante',
    drape: 'Caída vertical que estiliza la silueta',
    climateRating: 'Eventos de tarde y noche (Arrugas mínimas)',
    swatchHex: '#750C24',
    accentHex: '#B88A43',
    idealFor: ['Pantalones tiro alto', 'Vestidos de cóctel', 'Blusas de gala'],
    careInstructions: 'Vaporizar a baja temperatura; no requiere planchado directo.',
    description:
      'Doble cara: exterior con brillo sutil sofisticado e interior mate suave sobre la piel. Mantiene su forma impecable durante horas sin marcar.',
  },
  {
    id: 'licra-uv',
    atelierName: 'Licra UV 50+',
    title: 'Licra Escultora con Filtro UV 50+',
    composition: '82% Poliamida reciclada · 18% Elastano Lycra Xtra Life',
    weight: '230 g/m² · Compresión media confortable',
    drape: 'Soporte firme con elasticidad en 4 direcciones',
    climateRating: 'Playa, piscina y resistencia al cloro/sal',
    swatchHex: '#2F5D62',
    accentHex: '#B88A43',
    idealFor: ['Trajes de baño enteros', 'Bikinis tiro alto', 'Tops deportivos'],
    careInstructions: 'Enjuagar con agua dulce tras el uso y secar a la sombra.',
    description:
      'Tejido técnico de secado rápido que brinda sujeción segura en busto y abdomen sin oprimir, bloqueando el 98% de los rayos UV.',
  },
];

interface FabricSwatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTextileForAtelier: (textileName: string) => void;
}

export function FabricSwatchModal({
  isOpen,
  onClose,
  onSelectTextileForAtelier,
}: FabricSwatchModalProps) {
  const [selectedId, setSelectedId] = useState<string>(FABRIC_SWATCHES[0].id);

  if (!isOpen) return null;

  const activeFabric =
    FABRIC_SWATCHES.find((f) => f.id === selectedId) ?? FABRIC_SWATCHES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Muestrario Interactivo de Telas Fashion Gaesit"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-[#FFF8F4] rounded-2xl border border-[#B88A43]/35 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#B88A43]/20 flex items-center justify-between">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#B88A43]">
              Textiles Seleccionados para Clima Ecuatoriano
            </p>
            <h2 className="font-editorial text-[24px] font-semibold text-[#292329]">
              Muestrario Interactivo de Telas del Taller
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar muestrario"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selector visual de retazos */}
        <div className="px-6 pt-4 pb-3 bg-white border-b border-[#B88A43]/15 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {FABRIC_SWATCHES.map((fabric) => {
            const isSelected = fabric.id === activeFabric.id;
            return (
              <button
                key={fabric.id}
                type="button"
                onClick={() => setSelectedId(fabric.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-[#F3D9DF]/70 border-[#750C24] shadow-xs'
                    : 'bg-[#FFF8F4] border-[#B88A43]/30 hover:border-[#750C24]/60'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-full shrink-0 border border-black/15 shadow-inner"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${fabric.swatchHex}, ${fabric.accentHex})`,
                  }}
                />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-bold text-[#292329] truncate">
                    {fabric.atelierName}
                  </p>
                  <p className="text-[10.5px] text-[#292329]/65 truncate">
                    {fabric.weight.split('·')[0]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Ficha técnica del textil activo */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#B88A43]/25 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#B88A43]/20">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl shrink-0 border border-[#B88A43]/40 shadow-sm flex items-center justify-center"
                  style={{
                    background: `repeating-linear-gradient(45deg, ${activeFabric.swatchHex}, ${activeFabric.swatchHex} 6px, ${activeFabric.accentHex}22 6px, ${activeFabric.accentHex}22 12px)`,
                  }}
                >
                  <Layers className="w-6 h-6 text-[#292329]/70" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#750C24]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A43]" />
                    Disponible en Taller Guayaquil
                  </span>
                  <h3 className="font-editorial text-[24px] font-bold text-[#292329] leading-tight">
                    {activeFabric.title}
                  </h3>
                  <p className="text-[12.5px] text-[#292329]/70 mt-0.5">
                    {activeFabric.composition}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[14px] text-[#292329]/85 leading-relaxed">
              {activeFabric.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#B88A43] flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5" />
                  Caída y Estructura
                </p>
                <p className="text-[12.5px] font-medium text-[#292329] mt-1">
                  {activeFabric.drape}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#B88A43] flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5" />
                  Comportamiento Térmico
                </p>
                <p className="text-[12.5px] font-medium text-[#292329] mt-1">
                  {activeFabric.climateRating}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#B88A43] flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5" />
                  Cuidado de Prenda
                </p>
                <p className="text-[12.5px] font-medium text-[#292329] mt-1">
                  {activeFabric.careInstructions}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#B88A43]/20">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[12px] font-semibold text-[#292329]/75 mr-1">
                  Ideal para:
                </span>
                {activeFabric.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-[#F3D9DF]/70 text-[#750C24] text-[11.5px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectTextileForAtelier(activeFabric.atelierName);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-lg bg-[#750C24] text-white text-[13px] font-semibold hover:bg-[#5C081B] cursor-pointer inline-flex items-center gap-2 shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-[#B88A43]" />
                <span>Cotizar prenda en {activeFabric.atelierName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}