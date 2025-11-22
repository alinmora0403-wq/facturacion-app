import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class CambioService {

  tipoCambio = signal<number | null>(null);

  constructor(private http: HttpClient) {}

  obtenerTipoCambio() {
    this.http.get('https://api.apis.net.pe/v1/tipo-cambio-sunat')
      .subscribe((res: any) => {
        this.tipoCambio.set(res.venta); // tipo de cambio venta
      });
  }
}
