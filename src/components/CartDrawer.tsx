import { useState } from 'react';
import { type CartItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [cityZone, setCityZone] = useState<'guayaquil' | 'provincias'>('guayaquil');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const freeShippingThreshold = cityZone === 'guayaquil' ? 95 : 120;
  const baseShipping = cityZone === 'guayaquil' ? 3.5 : 5.5;
  const shippingCost =
    items.length === 0 || subtotal >= freeShippingThreshold ? 0 : baseShipping;
  const total = subtotal + shippingCost;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `FG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderCode(orderNum);
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setConfirmedOrderCode(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#292329]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras Fashion Gaesit"
    >
      <div
        className="fixed inset-0"
        onClick={handleCloseDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FFF8F4] h-full flex flex-col shadow-2xl border-l border-[#B88A43]/30">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#B88A43]/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#750C24]" strokeWidth={1.75} />
            <h2 className="font-editorial text-[24px] font-semibold text-[#292329]">
              Tu Bolsa de Compras
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Cerrar bolsa de compras"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {confirmedOrderCode ? (
            <div className="bg-white rounded-xl p-6 border border-[#B88A43]/30 space-y-4 text-center my-6 shadow-xs">
              <CheckCircle2
                className="w-11 h-11 text-[#750C24] mx-auto"
                strokeWidth={1.75}
              />
              <div>
                <p className="text-[12.5px] font-semibold text-[#750C24]">
                  Solicitud Confirmada
                </p>
                <h3 className="font-editorial text-[26px] font-semibold text-[#292329] mt-1">
                  Pedido {confirmedOrderCode}
                </h3>
              </div>
              <p className="text-[14px] text-[#292329]/80 leading-relaxed">
                Gracias, <strong>{customerName || 'estimada clienta'}</strong>.
                Nuestro taller en Colinas de la Alborada verificará tus tallas y
                te escribirá al <strong>{customerPhone || 'número registrado'}</strong>{' '}
                para coordinar tu entrega o cita de ajuste.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-3 rounded-lg bg-[#750C24] text-white text-[13.5px] font-semibold cursor-pointer hover:bg-[#5C081B]"
              >
                Seguir explorando Fashion Gaesit
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <ShoppingBag
                className="w-10 h-10 text-[#750C24]/40 mx-auto"
                strokeWidth={1.5}
              />
              <p className="font-editorial text-[22px] font-semibold text-[#292329]">
                Tu bolsa está vacía
              </p>
              <p className="text-[13.5px] text-[#292329]/70 max-w-[28ch] mx-auto">
                Explora nuestra colección M–XXL o diseña una prenda personalizada
                en nuestro Atelier.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-3.5 border border-[#B88A43]/20 flex gap-3.5 shadow-xs"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F3D9DF]/40 shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-[18px] font-semibold text-[#292329] leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-[12px] font-medium text-[#750C24] mt-0.5">
                            {item.isBespoke
                              ? 'Confección a Medida'
                              : `Talla ${item.sizeLabel}`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Eliminar ${item.name}`}
                          className="text-[#292329]/45 hover:text-[#750C24] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.bespokeDetails && (
                        <p className="text-[11.5px] text-[#292329]/70 leading-snug mt-1">
                          {item.bespokeDetails}
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center border border-[#B88A43]/30 rounded-md bg-[#FFF8F4]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label="Disminuir cantidad"
                            className="w-7 h-7 flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-[13px] font-semibold tabular-nums text-[#292329]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label="Aumentar cantidad"
                            className="w-7 h-7 flex items-center justify-center text-[#292329] hover:bg-[#F3D9DF] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-[15px] font-bold text-[#750C24] tabular-nums">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Zona de envío y confirmación rápida */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="bg-white rounded-xl p-4 border border-[#B88A43]/20 space-y-3 shadow-xs"
              >
                <p className="text-[13px] font-semibold text-[#292329]">
                  Datos para envío o retiro en Guayaquil
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCityZone('guayaquil')}
                    className={`py-2 px-2.5 rounded-lg text-[12px] font-medium border cursor-pointer ${
                      cityZone === 'guayaquil'
                        ? 'bg-[#750C24] text-white border-[#750C24]'
                        : 'bg-[#FFF8F4] text-[#292329] border-[#B88A43]/30'
                    }`}
                  >
                    Guayaquil ($3.50)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCityZone('provincias')}
                    className={`py-2 px-2.5 rounded-lg text-[12px] font-medium border cursor-pointer ${
                      cityZone === 'provincias'
                        ? 'bg-[#750C24] text-white border-[#750C24]'
                        : 'bg-[#FFF8F4] text-[#292329] border-[#B88A43]/30'
                    }`}
                  >
                    Otras Provincias ($5.50)
                  </button>
                </div>

                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nombre completo"
                  className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Teléfono / WhatsApp (Ej. 099 123 4567)"
                  className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                />
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Dirección exacta o 'Retiro en Colinas de la Alborada'"
                  className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                />
              </form>
            </>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !confirmedOrderCode && (
          <div className="p-6 bg-white border-t border-[#B88A43]/20 space-y-3">
            <div className="space-y-1.5 text-[13.5px]">
              <div className="flex justify-between text-[#292329]/75">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#292329]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-[#292329]/75">
                <span>
                  Envío ({cityZone === 'guayaquil' ? 'Guayaquil' : 'Provincias'})
                </span>
                <span className="tabular-nums font-medium text-[#750C24]">
                  {shippingCost === 0 ? 'Gratis' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[16px] font-bold text-[#292329] pt-2 border-t border-[#B88A43]/20">
                <span>Total estimado</span>
                <span className="text-[#750C24] tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 rounded-lg bg-[#750C24] text-white text-[14px] font-semibold hover:bg-[#5C081B] transition-colors cursor-pointer shadow-xs"
            >
              Confirmar Pedido y Coordinar Entrega
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
