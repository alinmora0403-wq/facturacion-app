import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class SunatService {

  empresa = signal<any>(null);
  loading = signal(false);

  constructor(private http: HttpClient) {}

  buscarRuc(ruc: string) {
    this.loading.set(true);

    this.http.get(`https://dniruc.apisperu.com/api/v1/ruc/${ruc}?token=TU_TOKEN`)
      .subscribe({
        next: (d) => {
          this.empresa.set(d);
          this.loading.set(false);
        },
        error: () => {
          this.empresa.set(null);
          this.loading.set(false);
        }
      });
  }
}
