import { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { printOrderReceipt } from '../utils/receiptPrint';
import { calculateRecommendedSize, type GarmentSize } from '../data/catalog';
import { type OrderStatus } from '../types/store';
import {
  X,
  Package,
  Ruler,
  CheckCircle2,
  Clock,
  Scissors,
  Sparkles,
  Trash2,
  UserCheck,
  ArrowRight,
  Printer,
} from 'lucide-react';

interface MyAccountModalProps {
  isOpen: boolean;
  initialTab?: 'orders' | 'profile';
  onClose: () => void;
  onApplyMeasurementsToCatalog: (
    size: GarmentSize,
    measurements: { bust: number; waist: number; hip: number }
  ) => void;
  onApplyMeasurementsToAtelier: (measurements: {
    bust: number;
    waist: number;
    hip: number;
  }) => void;
}

const ORDER_STEPS: OrderStatus[] = [
  'Confirmado',
  'En Patronaje',
  'En Confección',
  'Listo para Entrega',
  'Entregado',
];

export function MyAccountModal({
  isOpen,
  initialTab = 'orders',
  onClose,
  onApplyMeasurementsToCatalog,
  onApplyMeasurementsToAtelier,
}: MyAccountModalProps) {
  const { orders, clientProfile, saveClientProfile, clearClientProfile } =
    useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>(initialTab);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bust, setBust] = useState('104');
  const [waist, setWaist] = useState('88');
  const [hip, setHip] = useState('114');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (clientProfile) {
      setName(clientProfile.name);
      setPhone(clientProfile.phone);
      setBust(String(clientProfile.bust));
      setWaist(String(clientProfile.waist));
      setHip(String(clientProfile.hip));
    }
  }, [clientProfile, isOpen]);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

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
      setFormError(
        'Ingresa medidas reales en cm (Busto 70–170, Cintura 55–160, Cadera 80–180).'
      );
      return;
    }

    const cleanPhone = phone.replace(/\s+/g, '');
    if (cleanPhone && !/^09\d{8}$/.test(cleanPhone)) {
      setFormError('El celular debe tener 10 dígitos y empezar con 09.');
      return;
    }

    const rec = calculateRecommendedSize(b, w, h);

    saveClientProfile({
      name: name.trim() || 'Clienta Fashion Gaesit',
      phone: cleanPhone,
      bust: b,
      waist: w,
      hip: h,
      recommendedSize: rec.recommended,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Mi Perfil y Pedidos Fashion Gaesit"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] bg-[#FFF8F4] rounded-2xl border border-[#B88A43]/35 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#B88A43]/20 flex items-center justify-between">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#750C24]">
              Espacio Personal de Clienta
            </p>
            <h2 className="font-editorial text-[24px] font-semibold text-[#292329]">
              {clientProfile ? `Hola, ${clientProfile.name}` : 'Mis Pedidos y Medidas'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 bg-white border-b border-[#B88A43]/20 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 text-[13.5px] font-semibold rounded-t-lg border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'orders'
                ? 'border-[#750C24] text-[#750C24] bg-[#FFF8F4]'
                : 'border-transparent text-[#292329]/65 hover:text-[#292329]'
            }`}
          >
            <Package className="w-4 h-4" />
            Mis Pedidos ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2.5 text-[13.5px] font-semibold rounded-t-lg border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'profile'
                ? 'border-[#750C24] text-[#750C24] bg-[#FFF8F4]'
                : 'border-transparent text-[#292329]/65 hover:text-[#292329]'
            }`}
          >
            <Ruler className="w-4 h-4" />
            Mis Medidas Guardadas
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeTab === 'orders' ? (
            orders.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-[#B88A43]/20 p-6 space-y-2">
                <Package className="w-10 h-10 text-[#750C24]/40 mx-auto" />
                <p className="font-editorial text-[21px] font-semibold text-[#292329]">
                  Aún no tienes pedidos registrados
                </p>
                <p className="text-[13px] text-[#292329]/70 max-w-sm mx-auto">
                  Cuando confirmes una prenda del catálogo o una confección a medida, podrás seguir aquí el avance en nuestro taller.
                </p>
              </div>
            ) : (
              orders.map((order) => {
                const currentIdx = ORDER_STEPS.indexOf(order.status);
                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-xl p-4 sm:p-5 border border-[#B88A43]/25 shadow-xs space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#B88A43]/15">
                      <div>
                        <span className="font-editorial text-[20px] font-bold text-[#750C24]">
                          {order.id}
                        </span>
                        <p className="text-[11.5px] text-[#292329]/65">
                          {new Date(order.createdAt).toLocaleDateString('es-EC', {
                            dateStyle: 'long',
                          })}{' '}
                          • {order.paymentMethod}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold bg-[#750C24]/10 text-[#750C24]">
                        <Scissors className="w-3.5 h-3.5" />
                        {order.status}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="space-y-1.5">
                      <div className="grid grid-cols-5 gap-1">
                        {ORDER_STEPS.map((step, idx) => (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-colors ${
                              idx <= currentIdx
                                ? 'bg-[#750C24]'
                                : 'bg-[#B88A43]/20'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex justify-between text-[10.5px] text-[#292329]/60">
                        <span>Confirmado</span>
                        <span>Patronaje</span>
                        <span>Costura</span>
                        <span>Listo</span>
                        <span>Entregado</span>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-1 text-[13px]">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-[#292329]/85"
                        >
                          <span>
                            {item.quantity}x {item.name}{' '}
                            <span className="text-[#750C24] font-medium">
                              ({item.sizeLabel})
                            </span>
                          </span>
                          <span className="font-semibold tabular-nums">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2.5 border-t border-[#B88A43]/15 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <span className="text-[#292329]/70 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#750C24]" />
                        {order.deliveryZone}: {order.customer.citySector}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => printOrderReceipt(order)}
                          className="px-2.5 py-1 rounded-md bg-[#FFF8F4] border border-[#B88A43]/40 text-[#750C24] text-[12px] font-semibold hover:bg-[#F3D9DF]/60 cursor-pointer inline-flex items-center gap-1"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Comprobante PDF</span>
                        </button>
                        <span className="font-bold text-[15px] text-[#292329] tabular-nums">
                          Total: ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )
          ) : (
            <div className="space-y-4">
              {clientProfile && (
                <div className="bg-white rounded-xl p-4 border border-[#750C24]/30 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#750C24] text-white flex items-center justify-center font-bold">
                      {clientProfile.recommendedSize}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#292329] flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-[#750C24]" />
                        Perfil activo: Talla {clientProfile.recommendedSize}
                      </p>
                      <p className="text-[12px] text-[#292329]/70">
                        Busto {clientProfile.bust} cm • Cintura {clientProfile.waist} cm • Cadera {clientProfile.hip} cm
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onApplyMeasurementsToCatalog(
                          clientProfile.recommendedSize,
                          {
                            bust: clientProfile.bust,
                            waist: clientProfile.waist,
                            hip: clientProfile.hip,
                          }
                        );
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#750C24] text-white text-[12px] font-semibold hover:bg-[#5C081B] cursor-pointer flex items-center gap-1"
                    >
                      Ver prendas talla {clientProfile.recommendedSize}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyMeasurementsToAtelier({
                          bust: clientProfile.bust,
                          waist: clientProfile.waist,
                          hip: clientProfile.hip,
                        });
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[#292329] text-[12px] font-semibold hover:bg-[#F3D9DF]/50 cursor-pointer flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#750C24]" />
                      Cotizar a medida
                    </button>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSaveProfile}
                className="bg-white rounded-xl p-5 border border-[#B88A43]/25 space-y-3.5"
              >
                <p className="text-[13.5px] font-semibold text-[#292329]">
                  Guarda tus medidas para autocompletar pedidos y cotizaciones
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-medium text-[#292329]/80 mb-1">
                      Tu Nombre
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. María José Chóez"
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#292329]/80 mb-1">
                      Celular / WhatsApp (opcional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0978818764"
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[12px] font-medium text-[#292329]/80 mb-1">
                      Busto (cm)
                    </label>
                    <input
                      type="number"
                      required
                      value={bust}
                      onChange={(e) => setBust(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#292329]/80 mb-1">
                      Cintura (cm)
                    </label>
                    <input
                      type="number"
                      required
                      value={waist}
                      onChange={(e) => setWaist(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#292329]/80 mb-1">
                      Cadera (cm)
                    </label>
                    <input
                      type="number"
                      required
                      value={hip}
                      onChange={(e) => setHip(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] tabular-nums"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="text-[12px] text-[#750C24] bg-[#F3D9DF]/70 px-3 py-2 rounded-lg">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  {clientProfile ? (
                    <button
                      type="button"
                      onClick={clearClientProfile}
                      className="text-[12px] text-[#292329]/60 hover:text-[#750C24] flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Borrar datos guardados
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#750C24] text-white text-[13px] font-semibold hover:bg-[#5C081B] cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Guardar Medidas en mi Perfil
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}