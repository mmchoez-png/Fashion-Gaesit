import { type CartItem, type GarmentSize } from '../data/catalog';

export type OrderStatus =
  | 'Confirmado'
  | 'En Patronaje'
  | 'En Confección'
  | 'Listo para Entrega'
  | 'Entregado';

export type PaymentMethod =
  | 'Transferencia Bancaria'
  | 'Deuna! / PayPhone'
  | 'Pago Contra Entrega (Guayaquil)';

export type DeliveryZone = 'Guayaquil' | 'Otras Provincias';

export interface OrderCustomer {
  fullName: string;
  phone: string;
  citySector: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: OrderCustomer;
  deliveryZone: DeliveryZone;
  shippingCost: number;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  total: number;
  status: OrderStatus;
}

export interface ClientProfile {
  name: string;
  phone: string;
  bust: number;
  waist: number;
  hip: number;
  recommendedSize: GarmentSize;
  updatedAt: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'success' | 'info' | 'accent';
}