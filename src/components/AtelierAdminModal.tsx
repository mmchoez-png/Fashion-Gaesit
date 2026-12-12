import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { type Order, type OrderStatus } from '../types/store';
import {
  X,
  Scissors,
  DollarSign,
  PackageCheck,
  Clock,
  PlusCircle,
  MessageSquare,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface AtelierAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_STATUSES: OrderStatus[] = [
  'Confirmado',
  'En Patronaje',
  'En Confección',
  'Listo para Entrega',
  'Entregado',
];

export function AtelierAdminModal({ isOpen, onClose }: AtelierAdminModalProps) {
  const { orders, updateOrderStatus, addOrder, pushToast } = useStore();
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');

  if (!isOpen) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const inProductionCount = orders.filter(
    (o) =>
      o.status === 'Confirmado' ||
      o.status === 'En Patronaje' ||
      o.status === 'En Confección'
  ).length;
  const readyOrDeliveredCount = orders.filter(
    (o) => o.status === 'Listo para Entrega' || o.status === 'Entregado'
  ).length;

  const visibleOrders =
    statusFilter === 'ALL'
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const handleSimulateOrder = () => {
    const randomNum = Math.floor(200 + Math.random() * 799);
    const demoOrder: Order = {
      id: `FG-2026-${randomNum}`,
      createdAt: new Date().toISOString(),
      customer: {
        fullName: 'Gabriela Villacís (Demo Sustentación)',
        phone: '0991234567',
        citySector: 'Guayaquil - Colinas de la Alborada',
        notes: 'Entalle suave en cintura y largo midi 110 cm',
      },
      deliveryZone: 'Guayaquil',
      shippingCost: 3.5,
      paymentMethod: 'Deuna! / PayPhone',
      items: [
        {
          id: `demo-${Date.now()}`,
          name: 'Blusa Envolvente Los Ceibos (A Medida)',
          price: 54,
          quantity: 1,
          sizeLabel: 'A Medida (106-88-114 cm)',
          image: './assets/images/prod_blusa_lino_1794603526377.jpg',
          isBespoke: true,
        },
      ],
      subtotal: 54,
      total: 57.5,
      status: 'Confirmado',
    };

    addOrder(demoOrder);
    pushToast({
      title: `Pedido demo ${demoOrder.id} registrado`,
      description: 'Listo para gestionar su avance en el taller.',
      variant: 'success',
    });
  };

  const buildWhatsAppUpdateLink = (order: Order) => {
    const cleanPhone = order.customer.phone.replace(/\D/g, '');
    const intlPhone = cleanPhone.startsWith('0')
      ? `593${cleanPhone.slice(1)}`
      : cleanPhone;
    const text = `Hola ${order.customer.fullName}, te saludamos del taller Fashion Gaesit. Tu pedido *${order.id}* ahora se encuentra en estado: *${order.status}*.`;
    return `https://wa.me/${intlPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292329]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Panel Administrativo del Taller Fashion Gaesit"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#FFF8F4] rounded-2xl border border-[#B88A43]/40 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#292329] text-white flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B88A43] flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5" />
              Gestión Interna del Atelier · Modo Modista
            </p>
            <h2 className="font-editorial text-[24px] font-semibold text-white">
              Control de Órdenes y Producción en Taller
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSimulateOrder}
              className="px-3.5 py-2 rounded-lg bg-[#750C24] hover:bg-[#5C081B] text-white text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5 border border-[#B88A43]/40"
            >
              <PlusCircle className="w-4 h-4 text-[#B88A43]" />
              <span className="hidden sm:inline">Simular Pedido Demo</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar panel de taller"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* KPIs del Taller */}
        <div className="px-6 py-4 bg-white border-b border-[#B88A43]/20 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
            <p className="text-[11px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#750C24]" />
              Órdenes Totales
            </p>
            <p className="font-editorial text-[26px] font-bold text-[#292329] tabular-nums mt-0.5">
              {orders.length}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
            <p className="text-[11px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-[#B88A43]" />
              Ingresos Taller
            </p>
            <p className="font-editorial text-[26px] font-bold text-[#B88A43] tabular-nums mt-0.5">
              ${totalRevenue.toFixed(2)}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
            <p className="text-[11px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#750C24]" />
              En Producción
            </p>
            <p className="font-editorial text-[26px] font-bold text-[#750C24] tabular-nums mt-0.5">
              {inProductionCount}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FFF8F4] border border-[#B88A43]/25">
            <p className="text-[11px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1">
              <PackageCheck className="w-3.5 h-3.5 text-emerald-700" />
              Listos / Entregados
            </p>
            <p className="font-editorial text-[26px] font-bold text-emerald-800 tabular-nums mt-0.5">
              {readyOrDeliveredCount}
            </p>
          </div>
        </div>

        {/* Filtros por Estado */}
        <div className="px-6 py-2.5 bg-[#F3D9DF]/45 border-b border-[#B88A43]/20 flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
              statusFilter === 'ALL'
                ? 'bg-[#292329] text-white'
                : 'bg-white text-[#292329]/75 hover:text-[#292329]'
            }`}
          >
            Todos ({orders.length})
          </button>
          {ALL_STATUSES.map((st) => {
            const count = orders.filter((o) => o.status === st).length;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#750C24] text-white'
                    : 'bg-white text-[#292329]/75 hover:text-[#750C24]'
                }`}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        {/* Listado de Órdenes */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {visibleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl p-5 border border-[#B88A43]/30 shadow-xs space-y-3"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#B88A43]/15">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-editorial text-[20px] font-bold text-[#750C24]">
                      {order.id}
                    </span>
                    <span className="text-[13px] font-semibold text-[#292329]">
                      · {order.customer.fullName}
                    </span>
                    <span className="text-[12px] text-[#292329]/60">
                      ({order.customer.phone})
                    </span>
                  </div>
                  <p className="text-[12px] text-[#292329]/70 mt-0.5">
                    {order.deliveryZone}: {order.customer.citySector} · Pago:{' '}
                    <strong>{order.paymentMethod}</strong> · Total:{' '}
                    <strong className="text-[#B88A43]">
                      ${order.total.toFixed(2)}
                    </strong>
                  </p>
                </div>

                {/* Selector de avance en taller */}
                <div className="flex flex-wrap items-center gap-2">
                  <label
                    htmlFor={`status-${order.id}`}
                    className="text-[11.5px] font-semibold text-[#292329]/70"
                  >
                    Estado:
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#FFF8F4] border border-[#750C24]/40 text-[12.5px] font-semibold text-[#750C24] cursor-pointer"
                  >
                    {ALL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <a
                    href={buildWhatsAppUpdateLink(order)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[12px] font-semibold inline-flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Notificar Clienta</span>
                  </a>
                </div>
              </div>

              {/* Prendas de la orden */}
              <div className="space-y-1.5 text-[13px]">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 bg-[#FFF8F4] px-3 py-2 rounded-lg border border-[#B88A43]/20"
                  >
                    <div>
                      <span className="font-semibold text-[#292329]">
                        {item.quantity}x {item.name}
                      </span>{' '}
                      <span className="text-[12px] font-medium text-[#750C24]">
                        [{item.sizeLabel}]
                      </span>
                      {item.bespokeDetails && (
                        <p className="text-[11.5px] text-[#292329]/70 mt-0.5">
                          {item.bespokeDetails}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-[#292329] tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {order.customer.notes && (
                <p className="text-[12px] text-[#292329]/75 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B88A43] shrink-0" />
                  <span>
                    <strong>Nota de clienta:</strong> {order.customer.notes}
                  </span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}