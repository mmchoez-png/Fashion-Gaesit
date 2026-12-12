import { useState, useEffect } from 'react';
import { type CartItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { useStore } from '../context/StoreContext';
import { printOrderReceipt } from '../utils/receiptPrint';
import {
  type DeliveryZone,
  type Order,
  type PaymentMethod,
} from '../types/store';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  MessageCircle,
  Copy,
  Printer,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  'Deuna! / PayPhone',
  'Transferencia Bancaria',
  'Pago Contra Entrega (Guayaquil)',
];

const WHATSAPP_NUMBER = '593978818764';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const { addOrder, clientProfile, pushToast } = useStore();

  const [cityZone, setCityZone] = useState<'guayaquil' | 'provincias'>(
    'guayaquil'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('Deuna! / PayPhone');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (clientProfile) {
      if (!customerName && clientProfile.name) {
        setCustomerName(clientProfile.name);
      }
      if (!customerPhone && clientProfile.phone) {
        setCustomerPhone(clientProfile.phone);
      }
    }
  }, [clientProfile]);

  useEffect(() => {
    if (
      cityZone === 'provincias' &&
      paymentMethod === 'Pago Contra Entrega (Guayaquil)'
    ) {
      setPaymentMethod('Deuna! / PayPhone');
    }
  }, [cityZone, paymentMethod]);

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

  const formatReceiptText = (order: Order) => {
    const lines = order.items.map(
      (i) =>
        `• ${i.quantity}x ${i.name} (${i.sizeLabel}) — $${(
          i.price * i.quantity
        ).toFixed(2)}`
    );
    return [
      `*PEDIDO FASHION GAESIT — ${order.id}*`,
      `Clienta: ${order.customer.fullName}`,
      `Teléfono: ${order.customer.phone}`,
      `Entrega (${order.deliveryZone}): ${order.customer.citySector}`,
      `Pago: ${order.paymentMethod}`,
      order.customer.notes ? `Nota: ${order.customer.notes}` : null,
      '',
      '*Detalle de prendas:*',
      ...lines,
      '',
      `Subtotal: $${order.subtotal.toFixed(2)}`,
      `Envío: ${
        order.shippingCost === 0
          ? 'Gratis'
          : `$${order.shippingCost.toFixed(2)}`
      }`,
      `*TOTAL: $${order.total.toFixed(2)}*`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanPhone = customerPhone.replace(/\s+/g, '');
    if (!/^09\d{8}$/.test(cleanPhone)) {
      setFormError(
        'Ingresa un celular ecuatoriano válido de 10 dígitos (Ej. 0991234567).'
      );
      return;
    }

    if (customerName.trim().length < 3) {
      setFormError('Por favor ingresa tu nombre y apellido.');
      return;
    }

    const deliveryZone: DeliveryZone =
      cityZone === 'guayaquil' ? 'Guayaquil' : 'Otras Provincias';

    const newOrder: Order = {
      id: `FG-2026-${Math.floor(200 + Math.random() * 799)}`,
      createdAt: new Date().toISOString(),
      customer: {
        fullName: customerName.trim(),
        phone: cleanPhone,
        citySector: customerAddress.trim(),
        notes: customerNotes.trim() || undefined,
      },
      deliveryZone,
      shippingCost,
      paymentMethod,
      items: [...items],
      subtotal,
      total,
      status: 'Confirmado',
    };

    addOrder(newOrder);
    setConfirmedOrder(newOrder);
    onClearCart();
    pushToast({
      title: `Pedido ${newOrder.id} registrado`,
      description: 'Guardado en tu historial y enviado al taller',
      variant: 'success',
    });
  };

  const handleCopyReceipt = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(formatReceiptText(confirmedOrder));
      pushToast({
        title: 'Comprobante copiado',
        description: `Código ${confirmedOrder.id} listo para pegar`,
        variant: 'info',
      });
    } catch {
      pushToast({
        title: 'No se pudo copiar automáticamente',
        variant: 'info',
      });
    }
  };

  const handleSendWhatsApp = () => {
    if (!confirmedOrder) return;
    const text = encodeURIComponent(formatReceiptText(confirmedOrder));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const handleCloseDrawer = () => {
    setConfirmedOrder(null);
    setFormError(null);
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
              {confirmedOrder ? 'Comprobante de Orden' : 'Tu Bolsa de Compras'}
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
          {confirmedOrder ? (
            <div className="bg-white rounded-2xl p-5 border border-[#B88A43]/35 space-y-4 shadow-xs">
              <div className="text-center space-y-1.5 pb-3 border-b border-dashed border-[#B88A43]/35">
                <CheckCircle2
                  className="w-10 h-10 text-[#750C24] mx-auto"
                  strokeWidth={1.75}
                />
                <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#750C24]">
                  Orden Registrada en Taller
                </p>
                <h3 className="font-editorial text-[26px] font-bold text-[#292329]">
                  {confirmedOrder.id}
                </h3>
                <p className="text-[12px] text-[#292329]/70">
                  {new Date(confirmedOrder.createdAt).toLocaleString('es-EC', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              </div>

              <div className="space-y-1.5 text-[12.5px] text-[#292329]/85 bg-[#FFF8F4] p-3.5 rounded-xl border border-[#B88A43]/20">
                <p>
                  <strong className="text-[#292329]">Clienta:</strong>{' '}
                  {confirmedOrder.customer.fullName}
                </p>
                <p>
                  <strong className="text-[#292329]">WhatsApp:</strong>{' '}
                  {confirmedOrder.customer.phone}
                </p>
                <p>
                  <strong className="text-[#292329]">Entrega:</strong>{' '}
                  {confirmedOrder.deliveryZone} —{' '}
                  {confirmedOrder.customer.citySector}
                </p>
                <p>
                  <strong className="text-[#292329]">Método de pago:</strong>{' '}
                  {confirmedOrder.paymentMethod}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-[12px] font-semibold text-[#292329]">
                  Resumen de Prendas ({confirmedOrder.items.length})
                </p>
                {confirmedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-[12.5px] py-1 border-b border-[#B88A43]/15 last:border-0"
                  >
                    <span className="text-[#292329]/85 pr-2">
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
                <div className="flex items-center justify-between pt-2 text-[14.5px] font-bold text-[#750C24]">
                  <span>Total a Coordinar</span>
                  <span className="tabular-nums">
                    ${confirmedOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full py-3 rounded-lg bg-[#1F7A4C] text-white text-[13.5px] font-semibold cursor-pointer hover:bg-[#18623D] flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enviar Comprobante por WhatsApp
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => printOrderReceipt(confirmedOrder)}
                    className="py-2.5 px-3 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[#292329] text-[12.5px] font-semibold cursor-pointer hover:bg-[#F3D9DF]/50 flex items-center justify-center gap-1.5"
                  >
                    <Printer className="w-4 h-4 text-[#750C24]" />
                    <span>Comprobante PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    className="py-2.5 px-3 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[#292329] text-[12.5px] font-semibold cursor-pointer hover:bg-[#F3D9DF]/50 flex items-center justify-center gap-1.5"
                  >
                    <Copy className="w-4 h-4 text-[#750C24]" />
                    <span>Copiar Texto</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="w-full py-2.5 rounded-lg bg-[#750C24] text-white text-[13px] font-semibold cursor-pointer hover:bg-[#5C081B]"
                >
                  Seguir explorando Fashion Gaesit
                </button>
              </div>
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

              {/* Formulario de entrega y pago */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="bg-white rounded-xl p-4 border border-[#B88A43]/20 space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-semibold text-[#292329]">
                    Datos de envío o retiro en Guayaquil
                  </p>
                  {subtotal < freeShippingThreshold && (
                    <span className="text-[11px] text-[#750C24] font-medium">
                      Envío gratis desde ${freeShippingThreshold}
                    </span>
                  )}
                </div>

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
                  placeholder="Nombre y apellido completo"
                  className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Celular / WhatsApp (Ej. 0991234567)"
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

                <div className="space-y-1.5 pt-1">
                  <label className="flex items-center gap-1.5 text-[12px] font-semibold text-[#292329]">
                    <CreditCard className="w-3.5 h-3.5 text-[#750C24]" />
                    Método de Pago Preferido
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as PaymentMethod)
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[13px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                  >
                    {PAYMENT_METHODS.filter(
                      (m) =>
                        cityZone === 'guayaquil' ||
                        m !== 'Pago Contra Entrega (Guayaquil)'
                    ).map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="Nota adicional para la modista (opcional)"
                  className="w-full px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/30 text-[12.5px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                />

                {formError && (
                  <p className="text-[12px] font-medium text-[#750C24] bg-[#F3D9DF]/70 px-3 py-2 rounded-lg">
                    {formError}
                  </p>
                )}

                <p className="flex items-center gap-1.5 text-[11px] text-[#292329]/65">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#750C24] shrink-0" />
                  Incluye garantía de reajuste gratuito en nuestro taller de
                  Guayaquil.
                </p>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !confirmedOrder && (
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
              Confirmar Pedido y Generar Comprobante
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}