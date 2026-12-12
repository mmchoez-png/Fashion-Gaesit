import { type Order } from '../types/store';

export function exportOrdersToCsv(orders: Order[]) {
  const headers = [
    'Codigo_Orden',
    'Fecha',
    'Estado_Taller',
    'Clienta',
    'Telefono_WhatsApp',
    'Zona_Entrega',
    'Direccion_Sector',
    'Metodo_Pago',
    'Prendas_Detalle',
    'Subtotal_USD',
    'Envio_USD',
    'Total_USD',
    'Notas_Modista',
  ];

  const escapeCsvCell = (val: string | number) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = orders.map((o) => {
    const itemsSummary = o.items
      .map((i) => `${i.quantity}x ${i.name} [${i.sizeLabel}]`)
      .join(' | ');
    const dateFormatted = new Date(o.createdAt).toLocaleString('es-EC');

    return [
      o.id,
      dateFormatted,
      o.status,
      o.customer.fullName,
      o.customer.phone,
      o.deliveryZone,
      o.customer.citySector,
      o.paymentMethod,
      itemsSummary,
      o.subtotal.toFixed(2),
      o.shippingCost.toFixed(2),
      o.total.toFixed(2),
      o.customer.notes ?? '',
    ]
      .map(escapeCsvCell)
      .join(';');
  });

  const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `Reporte_Taller_FashionGaesit_${today}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}