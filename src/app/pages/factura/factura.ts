import { Component, signal, effect } from '@angular/core';
import { ReniecService } from '../../shared/reniec.service';
import { SunatService } from '../../shared/sunat.service';
import { CambioService } from '../../shared/cambio.service';

@Component({
  selector: 'app-factura',
  standalone: true,
  templateUrl: './factura.page.html',
  styleUrls: ['./factura.page.scss']
})
export class FacturaPage {

  dni = signal('');
  ruc = signal('');
  montoDolares = signal(0);
  montoSoles = signal(0);

  constructor(
    public reniec: ReniecService,
    public sunat: SunatService,
    public cambio: CambioService
  ) {

    // HOOK: efecto automático al cambiar monto en dólares
    effect(() => {
      if (this.cambio.tipoCambio()) {
        this.montoSoles.set(
          this.montoDolares() * this.cambio.tipoCambio()!
        );
      }
    });
  }

  buscarDni() {
    this.reniec.buscarDni(this.dni());
  }

  buscarRuc() {
    this.sunat.buscarRuc(this.ruc());
  }

  cargarTipoCambio() {
    this.cambio.obtenerTipoCambio();
  }
}
