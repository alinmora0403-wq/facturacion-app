export interface FacturaItem {
  id?: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number; // en soles (si el pago en USD, convertimos antes)
  impuestoPct?: number; // ej. 18 para IGV
}

export interface Factura {
  id?: string;
  fecha: string; // ISO
  cliente: {
    tipo: 'DNI'|'RUC';
    numero: string;
    nombre?: string; // o razonSocial
    direccion?: string;
  };
  items: FacturaItem[];
  subtotal: number;
  impuesto: number;
  total: number;
  moneda: 'PEN'|'USD';
  totalEnSoles?: number; // calculado si moneda = USD
  pago: {
    metodo: 'Efectivo'|'Tarjeta'|'Transferencia';
    monto: number; // en la moneda elegida
  }
}
