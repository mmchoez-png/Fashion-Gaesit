import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { type Order, type OrderStatus } from '../types/store';
import { PRODUCTS, type GarmentSize } from '../data/catalog';
import { BrandLogo } from './BrandLogo';
import { printOrderReceipt } from '../utils/receiptPrint';
import { exportOrdersToCsv } from '../utils/exportOrdersCsv';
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
  Printer,
  FileSpreadsheet,
  Sliders,
  ClipboardList,
  RotateCcw,
} from 'lucide-react';

const ALL_STATUSES: OrderStatus[] = [
  'Confirmado',
  'En Patronaje',
  'En Confección',
  'Listo para Entrega',
  'Entregado',
];

const ALL_SIZES: GarmentSize[] = ['M', 'L', 'XL', 'XXL'];
const ADMIN_SESSION_KEY = 'fashion_gaesit_modista_auth_v1';

export function AtelierAdminPage() {
  const {
    orders,
    updateOrderStatus,
    addOrder,
    pushToast,
    productOverrides,
    updateProductOverride,
    resetProductOverrides,
  } = useStore();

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
  const [adminTab, setAdminTab] = useState<'orders' | 'inventory'>('orders');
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
                Ingresa tus credenciales para gestionar órdenes, inventario y entregas.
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
                  autoComplete="off"
                  placeholder="modista@fashiongaesit.ec"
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
                    autoComplete="new-password"
                    placeholder="••••••••••"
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

  const handleToggleProductSize = (productId: string, defaultSizes: GarmentSize[], size: GarmentSize) => {
    const currentSizes = productOverrides[productId]?.sizes ?? defaultSizes;
    const exists = currentSizes.includes(size);
    if (exists && currentSizes.length === 1) {
      pushToast({
        title: 'Mínimo una talla activa',
        description: 'Cada prenda debe mantener al menos una talla disponible.',
        variant: 'info',
      });
      return;
    }
    const nextSizes = exists
      ? currentSizes.filter((s) => s !== size)
      : ALL_SIZES.filter((s) => [...currentSizes, size].includes(s));

    updateProductOverride(productId, { sizes: nextSizes });
    pushToast({
      title: 'Disponibilidad actualizada',
      description: `Talla ${size} ${exists ? 'pausada' : 'activada'} en tienda.`,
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
                Gestión Interna del Atelier · Sesión Activa: Modista
              </p>
              <h1 className="font-editorial text-[22px] sm:text-[26px] font-bold leading-tight">
                Control de Órdenes e Inventario del Taller
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                exportOrdersToCsv(orders);
                pushToast({
                  title: 'Reporte CSV descargado',
                  description: `${orders.length} órdenes exportadas para Excel.`,
                  variant: 'success',
                });
              }}
              className="px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5 border border-emerald-500/30"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Exportar Excel (CSV)</span>
            </button>

            <button
              type="button"
              onClick={handleSimulateOrder}
              className="px-3.5 py-2 rounded-lg bg-[#750C24] hover:bg-[#5C081B] text-white text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5 border border-[#B88A43]/40"
            >
              <PlusCircle className="w-4 h-4 text-[#B88A43]" />
              <span>Simular Pedido</span>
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
              className="px-3 py-2 rounded-lg bg-white/10 hover:bg-red-900/70 text-white/90 text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Salir</span>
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

        {/* Selector Principal de Módulo: Órdenes vs Inventario */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B88A43]/30 pb-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAdminTab('orders')}
              className={`px-4 py-2.5 rounded-xl text-[13.5px] font-semibold cursor-pointer inline-flex items-center gap-2 transition-colors ${
                adminTab === 'orders'
                  ? 'bg-[#750C24] text-white shadow-xs'
                  : 'bg-white text-[#292329]/80 border border-[#B88A43]/30 hover:text-[#750C24]'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Órdenes de Confección ({orders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setAdminTab('inventory')}
              className={`px-4 py-2.5 rounded-xl text-[13.5px] font-semibold cursor-pointer inline-flex items-center gap-2 transition-colors ${
                adminTab === 'inventory'
                  ? 'bg-[#750C24] text-white shadow-xs'
                  : 'bg-white text-[#292329]/80 border border-[#B88A43]/30 hover:text-[#750C24]'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Inventario, Precios y Tallas ({PRODUCTS.length})</span>
            </button>
          </div>

          {adminTab === 'inventory' && Object.keys(productOverrides).length > 0 && (
            <button
              type="button"
              onClick={resetProductOverrides}
              className="px-3.5 py-2 rounded-lg bg-white border border-[#B88A43]/40 text-[#750C24] text-[12.5px] font-semibold hover:bg-[#F3D9DF]/50 cursor-pointer inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar valores originales</span>
            </button>
          )}
        </div>

        {adminTab === 'orders' ? (
          <>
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

                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor={`status-${order.id}`}
                        className="text-[12px] font-semibold text-[#292329]/70"
                      >
                        Estado:
                      </label>
                      <select
                        id={`status-${order.id}`}
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className="px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#750C24]/40 text-[12.5px] font-semibold text-[#750C24] cursor-pointer"
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => printOrderReceipt(order)}
                        className="px-3 py-2 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/45 text-[#292329] hover:bg-[#F3D9DF]/50 text-[12.5px] font-semibold cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Printer className="w-3.5 h-3.5 text-[#750C24]" />
                        <span>PDF</span>
                      </button>

                      <a
                        href={buildWhatsAppUpdateLink(order)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Notificar Clienta</span>
                      </a>
                    </div>
                  </div>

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
          </>
        ) : (
          /* PESTAÑA DE INVENTARIO, PRECIOS Y TALLAS ACTIVAS */
          <div className="bg-white rounded-2xl border border-[#B88A43]/30 shadow-xs overflow-hidden">
            <div className="px-6 py-4 bg-[#FFF8F4] border-b border-[#B88A43]/25">
              <h2 className="font-editorial text-[22px] font-bold text-[#292329]">
                Control de Stock por Talla y Precio en Tienda
              </h2>
              <p className="text-[13px] text-[#292329]/70">
                Los cambios que realices aquí se reflejan automáticamente en la tienda pública.
              </p>
            </div>

            <div className="divide-y divide-[#B88A43]/20">
              {PRODUCTS.map((product) => {
                const currentPrice =
                  productOverrides[product.id]?.price ?? product.price;
                const activeSizes =
                  productOverrides[product.id]?.sizes ?? product.sizes;

                return (
                  <div
                    key={product.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 rounded-xl object-cover object-top border border-[#B88A43]/30 shrink-0"
                      />
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#B88A43]">
                          {product.category}
                        </span>
                        <h3 className="font-editorial text-[20px] font-bold text-[#292329]">
                          {product.name}
                        </h3>
                        <p className="text-[12px] text-[#292329]/65">
                          {product.textile}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">
                      {/* Control de Tallas Activas */}
                      <div>
                        <span className="block text-[11px] font-semibold uppercase text-[#292329]/60 mb-1.5">
                          Tallas Disponibles (clic para activar/pausar)
                        </span>
                        <div className="flex items-center gap-1.5">
                          {ALL_SIZES.map((sz) => {
                            const isActive = activeSizes.includes(sz);
                            return (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  handleToggleProductSize(
                                    product.id,
                                    product.sizes,
                                    sz
                                  )
                                }
                                className={`w-10 h-9 rounded-lg text-[12.5px] font-bold border transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-[#750C24] text-white border-[#750C24]'
                                    : 'bg-[#FFF8F4] text-[#292329]/40 border-[#B88A43]/30 line-through'
                                }`}
                              >
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Control de Precio USD */}
                      <div>
                        <label
                          htmlFor={`price-${product.id}`}
                          className="block text-[11px] font-semibold uppercase text-[#292329]/60 mb-1.5"
                        >
                          Precio PVP (USD)
                        </label>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[14px] font-bold text-[#B88A43]">$</span>
                          <input
                            id={`price-${product.id}`}
                            type="number"
                            min={10}
                            max={500}
                            step="0.50"
                            value={currentPrice}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              if (!Number.isNaN(val) && val >= 1) {
                                updateProductOverride(product.id, { price: val });
                              }
                            }}
                            className="w-24 px-3 py-1.5 rounded-lg bg-[#FFF8F4] border border-[#B88A43]/40 text-[14px] font-bold text-[#292329] tabular-nums"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}