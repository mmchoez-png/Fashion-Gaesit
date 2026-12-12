import { type Order } from '../types/store';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function printOrderReceipt(order: Order) {
  const printWindow = window.open('', '_blank', 'width=820,height=920');
  if (!printWindow) {
    window.alert('Por favor permite las ventanas emergentes para generar el comprobante PDF.');
    return;
  }

  const formattedDate = new Date(order.createdAt).toLocaleString('es-EC', {
    dateStyle: 'long',
    timeStyle: 'short',
  });

  const rowsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #ead8c3;">
          <strong>${escapeHtml(item.name)}</strong>
          <div style="font-size:12px;color:#750C24;margin-top:2px;">
            ${item.isBespoke ? 'Confección a Medida' : 'Talla ' + escapeHtml(item.sizeLabel)}
          </div>
          ${
            item.bespokeDetails
              ? `<div style="font-size:11.5px;color:#555;margin-top:2px;">${escapeHtml(item.bespokeDetails)}</div>`
              : ''
          }
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #ead8c3;text-align:center;">${item.quantity}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #ead8c3;text-align:right;">$${item.price.toFixed(2)}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #ead8c3;text-align:right;font-weight:600;">$${(item.price * item.quantity).toFixed(2)}</td>
      </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Comprobante ${escapeHtml(order.id)} — Fashion Gaesit</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: #292329;
      background: #fff;
      margin: 0;
      padding: 32px;
    }
    .sheet {
      max-width: 720px;
      margin: 0 auto;
      border: 1.5px solid #B88A43;
      border-radius: 14px;
      padding: 28px 32px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #750C24;
      padding-bottom: 16px;
      margin-bottom: 20px;
    }
    .brand-title {
      font-family: Georgia, serif;
      font-size: 26px;
      color: #750C24;
      margin: 0;
    }
    .brand-sub {
      font-size: 11px;
      letter-spacing: 1.5px;
      color: #B88A43;
      font-weight: 700;
      text-transform: uppercase;
      margin-top: 3px;
    }
    .badge {
      background: #F3D9DF;
      color: #750C24;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      display: inline-block;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      background: #FFF8F4;
      border: 1px solid #ead8c3;
      border-radius: 10px;
      padding: 14px 16px;
      font-size: 13px;
      margin-bottom: 20px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13.5px;
      margin-bottom: 18px;
    }
    th {
      background: #292329;
      color: #fff;
      padding: 9px 8px;
      text-align: left;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .totals {
      margin-left: auto;
      width: 260px;
      font-size: 13.5px;
    }
    .totals-row {
      display: flex;
      justify-content: space-between;
      padding: 5px 0;
    }
    .totals-final {
      border-top: 2px solid #750C24;
      margin-top: 6px;
      padding-top: 8px;
      font-size: 17px;
      font-weight: 700;
      color: #750C24;
    }
    .footer {
      margin-top: 26px;
      padding-top: 14px;
      border-top: 1px dashed #B88A43;
      font-size: 11.5px;
      color: #555;
      text-align: center;
    }
    @media print {
      body { padding: 0; }
      .sheet { border: none; padding: 12px; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div>
        <h1 class="brand-title">Fashion Gaesit</h1>
        <div class="brand-sub">Atelier &amp; Tallas Reales · Guayaquil, Ecuador</div>
        <div style="font-size:12px;color:#555;margin-top:4px;">Colinas de la Alborada · WhatsApp Taller: +593 97 881 8764</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11px;text-transform:uppercase;color:#666;font-weight:600;">Orden de Taller</div>
        <div style="font-family:Georgia,serif;font-size:22px;font-weight:700;color:#292329;">${escapeHtml(order.id)}</div>
        <div style="margin-top:6px;"><span class="badge">${escapeHtml(order.status)}</span></div>
      </div>
    </div>

    <div class="grid">
      <div>
        <div><strong>Clienta:</strong> ${escapeHtml(order.customer.fullName)}</div>
        <div style="margin-top:4px;"><strong>Teléfono / WhatsApp:</strong> ${escapeHtml(order.customer.phone)}</div>
        <div style="margin-top:4px;"><strong>Fecha de emisión:</strong> ${escapeHtml(formattedDate)}</div>
      </div>
      <div>
        <div><strong>Zona de entrega:</strong> ${escapeHtml(order.deliveryZone)}</div>
        <div style="margin-top:4px;"><strong>Dirección / Retiro:</strong> ${escapeHtml(order.customer.citySector)}</div>
        <div style="margin-top:4px;"><strong>Método de pago:</strong> ${escapeHtml(order.paymentMethod)}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Prenda y Especificaciones</th>
          <th style="text-align:center;">Cant.</th>
          <th style="text-align:right;">Unitario</th>
          <th style="text-align:right;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    ${
      order.customer.notes
        ? `<div style="background:#FFF8F4;border-left:3px solid #B88A43;padding:10px 12px;font-size:12.5px;margin-bottom:16px;">
            <strong>Notas para la modista:</strong> ${escapeHtml(order.customer.notes)}
           </div>`
        : ''
    }

    <div class="totals">
      <div class="totals-row">
        <span>Subtotal prendas:</span>
        <span>$${order.subtotal.toFixed(2)}</span>
      </div>
      <div class="totals-row">
        <span>Envío (${escapeHtml(order.deliveryZone)}):</span>
        <span>${order.shippingCost === 0 ? 'Gratis' : '$' + order.shippingCost.toFixed(2)}</span>
      </div>
      <div class="totals-row totals-final">
        <span>TOTAL USD:</span>
        <span>$${order.total.toFixed(2)}</span>
      </div>
    </div>

    <div class="footer">
      Este comprobante respalda tu confección o compra en Fashion Gaesit e incluye garantía de reajuste sin costo en nuestro atelier de Guayaquil.
    </div>
  </div>
  <script>
    window.onload = function () {
      window.print();
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}