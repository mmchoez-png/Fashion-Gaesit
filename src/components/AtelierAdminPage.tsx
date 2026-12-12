import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { type Order, type OrderStatus } from '../types/store';
import { BrandLogo } from './BrandLogo';
import {
  DollarSign,
  PackageCheck,
  Clock,
  PlusCircle,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  LogOut,
  ExternalLink,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react';

const ALL_STATUSES: OrderStatus[] = [
  'Confirmado',
  'En Patronaje',
  'En Confección',
  'Listo para Entrega',
  'Entregado',
];

const ADMIN_SESSION_KEY = 'fashion_gaesit_modista_auth_v1';

export function AtelierAdminPage() {
  const { orders, updateOrderStatus, addOrder, pushToast } = useStore();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim().toLowerCase();
    const validUser =
      cleanUser === 'modista@fashiongaesit.ec' || cleanUser === 'modista';
    const validPass = password === 'Gaesit2026' || password === '2026';

    if (!validUser || !validPass) {
      setLoginError(
        'Credenciales incorrectas. Usa usuario: modista@fashiongaesit.ec y clave: Gaesit2026'
      );
      return;
    }

    setLoginError(null);
    setIsAuthenticated(true);
    try {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } catch {
      // Ignorar
    }
    pushToast({
      title: 'Sesión iniciada en el Taller',
      description: 'Bienvenida, Maestra Modista · Fashion Gaesit',
      variant: 'success',
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignorar
    }
  };

  const handleBackToStore = () => {
    window.location.hash = '';
  };

  // PANTALLA DE LOGIN DEL TALLER
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FFF8F4] flex flex-col justify-between">
        <header className="bg-white border-b border-[#B88A43]/25 px-6 py-4 flex items-center justify-between">
          <BrandLogo color="#750C24" textColor="#292329" subtextColor="#666666" size="sm" />
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleBackToStore();
            }}
            className="text-[13px] font-semibold text-[#750C24] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Volver a la Tienda</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </header>

        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#B88A43]/40 shadow-xl overflow-hidden">
            <div className="bg-[#292329] text-white px-6 py-6 text-center space-y-2">
              <div className="flex justify-center pb-1">
                <BrandLogo
                  color="#750C24"
                  textColor="#FFFFFF"
                  subtextColor="#D6C7B8"
                  size="md"
                  showText={false}
                />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B88A43]">
                Acceso Restringido · Atelier Guayaquil
              </p>
              <h1 className="font-editorial text-[26px] font-bold">
                Portal de Modistas y Taller
              </h1>
              <p className="text-[12.5px] text-white/75">
                Ingresa tus credenciales para gestionar órdenes, patronaje y entregas.
              </p>
            </div>

            <form onSubmit={handleLogin} autoComplete="off" className="p-6 space-y-4">
              <div>
                <label
                  htmlFor="modista-user"
                  className="block text-[12.5px] font-semibold text-[#292329] mb-1.5"
                >
                  Usuario o Correo Institucional
                </label>
                <input
                  id="modista-user"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="off" placeholder="modista@fashiongaesit.ec"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[14px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                />
              </div>

              <div>
                <label
                  htmlFor="modista-pass"
                  className="block text-[12.5px] font-semibold text-[#292329] mb-1.5"
                >
                  Contraseña del Taller
                </label>
                <div className="relative">
                  <input
                    id="modista-pass"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password" placeholder="••••••••••"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[14px] text-[#292329] focus-visible:outline-2 focus-visible:outline-[#750C24]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Mostrar u ocultar contraseña"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#292329]/55 hover:text-[#750C24] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <p className="text-[12.5px] text-[#750C24] bg-[#F3D9DF]/80 border border-[#750C24]/30 px-3.5 py-2 rounded-lg">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#750C24] hover:bg-[#5C081B] text-white text-[14px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-[#B88A43]" />
                <span>Ingresar al Panel del Taller</span>
              </button>

              {/* Caja de credenciales para demostración académica */}
              <div className="pt-3 border-t border-[#B88A43]/25 flex items-center justify-between gap-2 text-[11.5px] text-[#292329]/70">
                <div>
                  <span className="block font-semibold text-[#292329]">
                    Demo Sustentación:
                  </span>
                  <span>modista@fashiongaesit.ec / Gaesit2026</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUsername('modista@fashiongaesit.ec');
                    setPassword('Gaesit2026');
                    setLoginError(null);
                  }}
                  className="px-2.5 py-1.5 rounded-md bg-[#F3D9DF] text-[#750C24] font-semibold hover:bg-[#750C24] hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 shrink-0"
                >
                  <KeyRound className="w-3 h-3" />
                  <span>Autocompletar</span>
                </button>
              </div>
            </form>
          </div>
        </main>

        <footer className="bg-[#292329] text-white/70 text-center py-3 text-[12px]">
          Fashion Gaesit · Módulo Administrativo de Confección y Patronaje · Guayaquil, Ecuador
        </footer>
      </div>
    );
  }

  // PANEL PRINCIPAL DEL TALLER (AUTENTICADO)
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
        phone: '0978818764',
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
      description: 'Sincronizado en tiempo real con la tienda.',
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
    <div className="min-h-screen bg-[#FFF8F4] flex flex-col">
      {/* Barra superior del Taller */}
      <header className="bg-[#292329] text-white border-b border-[#B88A43]/40 sticky top-0 z-30">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo
              color="#750C24"
              textColor="#FFFFFF"
              subtextColor="#B88A43"
              size="sm"
              showText={false}
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B88A43]">
                Gestión Interna del Atelier · Sesion Activa: Modista
              </p>
              <h1 className="font-editorial text-[22px] sm:text-[26px] font-bold leading-tight">
                Control de Órdenes y Producción en Taller
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSimulateOrder}
              className="px-3.5 py-2 rounded-lg bg-[#750C24] hover:bg-[#5C081B] text-white text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5 border border-[#B88A43]/40"
            >
              <PlusCircle className="w-4 h-4 text-[#B88A43]" />
              <span>Simular Pedido Demo</span>
            </button>

            <a
              href="./"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
            >
              <span>Abrir Tienda</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-red-900/70 text-white/90 text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
        {/* KPIs del Taller */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#B88A43]/30 shadow-xs">
            <p className="text-[11.5px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#750C24]" />
              Órdenes Totales
            </p>
            <p className="font-editorial text-[32px] font-bold text-[#292329] tabular-nums mt-1">
              {orders.length}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#B88A43]/30 shadow-xs">
            <p className="text-[11.5px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-[#B88A43]" />
              Ingresos Taller
            </p>
            <p className="font-editorial text-[32px] font-bold text-[#B88A43] tabular-nums mt-1">
              ${totalRevenue.toFixed(2)}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#B88A43]/30 shadow-xs">
            <p className="text-[11.5px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#750C24]" />
              En Producción
            </p>
            <p className="font-editorial text-[32px] font-bold text-[#750C24] tabular-nums mt-1">
              {inProductionCount}
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#B88A43]/30 shadow-xs">
            <p className="text-[11.5px] font-semibold uppercase text-[#292329]/60 flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-emerald-700" />
              Listos / Entregados
            </p>
            <p className="font-editorial text-[32px] font-bold text-emerald-800 tabular-nums mt-1">
              {readyOrDeliveredCount}
            </p>
          </div>
        </div>

        {/* Filtros por Estado */}
        <div className="p-2 rounded-xl bg-[#F3D9DF]/55 border border-[#B88A43]/25 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setStatusFilter('ALL')}
            className={`px-3.5 py-2 rounded-lg text-[12.5px] font-semibold whitespace-nowrap cursor-pointer ${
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
                className={`px-3.5 py-2 rounded-lg text-[12.5px] font-semibold whitespace-nowrap cursor-pointer ${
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
        <div className="space-y-4">
          {visibleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-[#B88A43]/30 shadow-xs space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-[#B88A43]/15">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-editorial text-[22px] font-bold text-[#750C24]">
                      {order.id}
                    </span>
                    <span className="text-[14px] font-semibold text-[#292329]">
                      · {order.customer.fullName}
                    </span>
                    <span className="text-[12.5px] text-[#292329]/60">
                      ({order.customer.phone})
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#292329]/70 mt-0.5">
                    {order.deliveryZone}: {order.customer.citySector} · Pago:{' '}
                    <strong>{order.paymentMethod}</strong> · Total:{' '}
                    <strong className="text-[#B88A43]">
                      ${order.total.toFixed(2)}
                    </strong>
                  </p>
                </div>

                {/* Selector de avance en taller */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <label
                    htmlFor={`status-${order.id}`}
                    className="text-[12px] font-semibold text-[#292329]/70"
                  >
                    Estado en Taller:
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#FFF8F4] border border-[#750C24]/40 text-[13px] font-semibold text-[#750C24] cursor-pointer"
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
                    className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Notificar Clienta</span>
                  </a>
                </div>
              </div>

              {/* Prendas de la orden */}
              <div className="space-y-2 text-[13.5px]">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 bg-[#FFF8F4] px-4 py-2.5 rounded-xl border border-[#B88A43]/20"
                  >
                    <div>
                      <span className="font-semibold text-[#292329]">
                        {item.quantity}x {item.name}
                      </span>{' '}
                      <span className="text-[12.5px] font-medium text-[#750C24]">
                        [{item.sizeLabel}]
                      </span>
                      {item.bespokeDetails && (
                        <p className="text-[12px] text-[#292329]/70 mt-0.5">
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
                <p className="text-[12.5px] text-[#292329]/75 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B88A43] shrink-0" />
                  <span>
                    <strong>Nota de clienta:</strong> {order.customer.notes}
                  </span>
                </p>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}