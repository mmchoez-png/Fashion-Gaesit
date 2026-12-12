import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import { type GarmentSize } from '../data/catalog';
import {
  type ClientProfile,
  type Order,
  type OrderStatus,
  type ToastMessage,
} from '../types/store';

const ORDERS_KEY = 'fashion_gaesit_orders_v1';
const PROFILE_KEY = 'fashion_gaesit_profile_v1';
const WISHLIST_KEY = 'fashion_gaesit_wishlist_v1';
const INVENTORY_KEY = 'fashion_gaesit_inventory_v1';

export interface ProductOverride {
  price?: number;
  sizes?: GarmentSize[];
}

const SEED_ORDERS: Order[] = [
  {
    id: 'FG-2026-104',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    customer: {
      fullName: 'Carolina Mendoza',
      phone: '0994128734',
      citySector: 'Guayaquil - Urdesa Central',
      notes: 'Entregar en horario de la tarde',
    },
    deliveryZone: 'Guayaquil',
    shippingCost: 3.5,
    paymentMethod: 'Deuna! / PayPhone',
    items: [
      {
        id: 'p3-XL',
        name: 'Pantalón Tiro Alto Estero',
        price: 48,
        quantity: 1,
        sizeLabel: 'XL',
        image: './assets/images/prod_pantalon_petroleo_1794603527691.jpg',
        isBespoke: false,
      },
    ],
    subtotal: 48,
    total: 51.5,
    status: 'En Confección',
  },
  {
    id: 'FG-2026-105',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    customer: {
      fullName: 'Valeria Ordóñez',
      phone: '0987654321',
      citySector: 'Samborondón - Km 4.5',
      notes: 'Ajuste de largo de falda midi a 112 cm',
    },
    deliveryZone: 'Guayaquil',
    shippingCost: 3.5,
    paymentMethod: 'Transferencia Bancaria',
    items: [
      {
        id: 'bespoke-seed-1',
        name: 'Vestido Fluido (A Medida)',
        price: 68,
        quantity: 1,
        sizeLabel: 'A Medida (108-88-118 cm)',
        image: './assets/images/prod_vestido_terracota_1794603529442.jpg',
        isBespoke: true,
      },
    ],
    subtotal: 68,
    total: 71.5,
    status: 'En Patronaje',
  },
];

interface StoreContextValue {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  clientProfile: ClientProfile | null;
  saveClientProfile: (profile: ClientProfile) => void;
  clearClientProfile: () => void;
  wishlistIds: string[];
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  productOverrides: Record<string, ProductOverride>;
  updateProductOverride: (productId: string, override: ProductOverride) => void;
  resetProductOverrides: () => void;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = window.localStorage.getItem(ORDERS_KEY);
      return saved ? (JSON.parse(saved) as Order[]) : SEED_ORDERS;
    } catch {
      return SEED_ORDERS;
    }
  });

  const [clientProfile, setClientProfile] = useState<ClientProfile | null>(
    () => {
      try {
        const saved = window.localStorage.getItem(PROFILE_KEY);
        return saved ? (JSON.parse(saved) as ClientProfile) : null;
      } catch {
        return null;
      }
    }
  );

  const [productOverrides, setProductOverrides] = useState<Record<string, ProductOverride>>(() => {
    try {
      const saved = window.localStorage.getItem(INVENTORY_KEY);
      return saved ? (JSON.parse(saved) as Record<string, ProductOverride>) : {};
    } catch {
      return {};
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleStorageSync = (e: StorageEvent) => {
      if (e.key === ORDERS_KEY && e.newValue) {
        try {
          setOrders(JSON.parse(e.newValue) as Order[]);
        } catch {
          // Ignorar JSON inválido
        }
      }
      if (e.key === INVENTORY_KEY) {
        try {
          setProductOverrides(e.newValue ? (JSON.parse(e.newValue) as Record<string, ProductOverride>) : {});
        } catch {
          // Ignorar
        }
      }
      if (e.key === PROFILE_KEY) {
        try {
          setClientProfile(e.newValue ? (JSON.parse(e.newValue) as ClientProfile) : null);
        } catch {
          // Ignorar
        }
      }
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignorar errores de cuota
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (clientProfile) {
        window.localStorage.setItem(PROFILE_KEY, JSON.stringify(clientProfile));
      } else {
        window.localStorage.removeItem(PROFILE_KEY);
      }
    } catch {
      // Ignorar
    }
  }, [clientProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INVENTORY_KEY, JSON.stringify(productOverrides));
    } catch {
      // Ignorar
    }
  }, [productOverrides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignorar
    }
  }, [wishlistIds]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      pushToast({
        title: `Pedido ${orderId} actualizado`,
        description: `Nuevo estado en taller: ${status}`,
        variant: 'info',
      });
    },
    [pushToast]
  );

  const saveClientProfile = useCallback(
    (profile: ClientProfile) => {
      setClientProfile(profile);
      pushToast({
        title: 'Medidas guardadas en tu perfil',
        description: `Talla recomendada ${profile.recommendedSize} (${profile.bust}-${profile.waist}-${profile.hip} cm)`,
        variant: 'success',
      });
    },
    [pushToast]
  );

  const clearClientProfile = useCallback(() => {
    setClientProfile(null);
    pushToast({
      title: 'Perfil de medidas eliminado',
      variant: 'info',
    });
  }, [pushToast]);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        pushToast({
          title: exists ? 'Quitado de favoritos' : 'Guardado en favoritos',
          description: productName,
          variant: exists ? 'info' : 'accent',
        });
        return next;
      });
    },
    [pushToast]
  );

  const updateProductOverride = useCallback((productId: string, override: ProductOverride) => {
    setProductOverrides((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], ...override },
    }));
  }, []);

  const resetProductOverrides = useCallback(() => {
    setProductOverrides({});
    pushToast({
      title: 'Catálogo restablecido',
      description: 'Precios y tallas originales restaurados.',
      variant: 'info',
    });
  }, [pushToast]);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  return (
    <StoreContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        clientProfile,
        saveClientProfile,
        clearClientProfile,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        productOverrides,
        updateProductOverride,
        resetProductOverrides,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore debe usarse dentro de StoreProvider');
  }
  return ctx;
}