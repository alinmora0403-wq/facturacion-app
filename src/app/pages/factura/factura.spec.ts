import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ReniecService } from '../../shared/reniec.service';
import { SunatService } from '../../shared/sunat.service';
import { CambioService } from '../../shared/cambio.service';
import { FacturasService } from '../../shared/facturas.service'; // implementar
import { v4 as uuidv4 } from 'uuid'; // opcional para id de items

@Component({
  selector: 'app-factura-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './factura-form.component.html',
  styleUrls: ['./factura-form.component.scss']
})
export class FacturaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private reniec = inject(ReniecService);
  private sunat = inject(SunatService);
  private cambio = inject(CambioService);
  private facturasSvc = inject(FacturasService);

  form = this.fb.group({
    fecha: [new Date().toISOString().slice(0,10), Validators.required],
    cliente: this.fb.group({
      tipo: ['DNI', Validators.required],
      numero: ['', [Validators.required]],
      nombre: ['', Validators.required],
      direccion: ['']
    }),
    items: this.fb.array([], Validators.required),
    moneda: ['PEN', Validators.required],
    pago: this.fb.group({
      metodo: ['Efectivo', Validators.required],
      monto: [0, [Validators.required, Validators.min(0.01)]]
    })
  });

  // signals para totales y tipo de cambio
  tipoCambio = signal<number | null>(null);
  subtotal = signal(0);
  impuesto = signal(0);
  total = signal(0);
  totalEnSoles = signal<number | null>(null);

  ngOnInit(): void {
    // inicializamos con una línea vacía
    if (this.items.length === 0) this.addItem();

    // obtener y actualizar tipo de cambio si se necesita
    this.cambio.obtenerTipoCambio().then?.(() => {
      // si tu servicio devuelve un Promise o usa señal, observa ahí
      this.tipoCambio.set(this.cambio.tipoCambio());
    });

    // recalcular totales cada vez que cambian los items, moneda o tipo de cambio
    // Usamos valueChanges (Reactive Forms)
    this.form.valueChanges.subscribe(() => {
      this.recalcularTotales();
    });

    // cuando tipoCambio cambie manualmente (si usas signal), recalcula
    // si usas cambio.tipoCambio() signal, puedes crear un efecto; aquí hacemos polling simple:
  }

  // getters
  get items(): FormArray {
    return this.form.get('items') as FormArray;
  }

  newItem() {
    return this.fb.group({
      id: [uuidv4()],
      descripcion: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0.01)]],
      impuestoPct: [18] // default IGV 18%
    });
  }

  addItem() {
    this.items.push(this.newItem());
  }

  removeItem(index: number) {
    this.items.removeAt(index);
    this.recalcularTotales();
  }

  // acción botón buscar DNI
  buscarDni() {
    const numero = this.form.get('cliente.numero')!.value;
    if (!numero || numero.toString().length !== 8) return;
    this.reniec.buscarDni(numero);
    // si ReniecService usa signals, suscribe o lee la señal:
    const persona = this.reniec.persona(); // si es signal
    if (persona) {
      this.form.patchValue({
        cliente: {
          nombre: `${persona.nombres} ${persona.apellidoPaterno || ''} ${persona.apellidoMaterno || ''}`
        }
      });
    }
  }

  buscarRuc() {
    const numero = this.form.get('cliente.numero')!.value;
    if (!numero || numero.toString().length !== 11) return;
    this.sunat.buscarRuc(numero);
    const empresa = this.sunat.empresa();
    if (empresa) {
      this.form.patchValue({
        cliente: {
          nombre: empresa.razonSocial,
          direccion: empresa.direccion
        }
      });
    }
  }

  recalcularTotales() {
    const items = this.items.controls.map(g => g.value);
    const subtotal = items.reduce((s, it) => s + (it.cantidad * it.precioUnitario), 0);
    const impuesto = items.reduce((s, it) => s + (it.cantidad * it.precioUnitario) * ((it.impuestoPct||0)/100), 0);
    const total = subtotal + impuesto;

    this.subtotal.set(+subtotal.toFixed(2));
    this.impuesto.set(+impuesto.toFixed(2));
    this.total.set(+total.toFixed(2));

    // conversión si la moneda es USD
    const moneda = this.form.get('moneda')!.value;
    const tipoCambio = this.tipoCambio();
    if (moneda === 'USD') {
      if (tipoCambio) {
        this.totalEnSoles.set(+((total * tipoCambio).toFixed(2)));
      } else {
        this.totalEnSoles.set(null); // aún no se obtuvo el tipo
      }
    } else {
      this.totalEnSoles.set(this.total());
    }
  }

  // envío al backend
  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = this.buildFacturaPayload();
    try {
      const resp = await this.facturasSvc.crear(payload);
      // mostrar mensaje de éxito, limpiar formulario o redirigir
      alert('Factura creada con éxito (id: ' + resp.id + ')');
      this.form.reset({ fecha: new Date().toISOString().slice(0,10), moneda: 'PEN' });
      this.items.clear();
      this.addItem();
    } catch (err) {
      console.error(err);
      alert('Error al crear factura: ' + (err?.message || err));
    }
  }

  private buildFacturaPayload() {
    const val = this.form.value;
    return {
      fecha: val.fecha,
      cliente: val.cliente,
      items: val.items,
      moneda: val.moneda,
      subtotal: this.subtotal(),
      impuesto: this.impuesto(),
      total: this.total(),
      totalEnSoles: this.totalEnSoles(),
      pago: val.pago
    };
  }
}
