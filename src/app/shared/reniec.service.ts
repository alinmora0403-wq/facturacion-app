import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReniecService {

  loading = signal(false);
  persona = signal<any>(null);

  constructor(private http: HttpClient) {}

  buscarDni(dni: string) {
    this.loading.set(true);

    this.http.get(`https://dniruc.apisperu.com/api/v1/dni/${dni}?token=TU_TOKEN`)
      .subscribe({
        next: (data) => {
          this.persona.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.persona.set(null);
          this.loading.set(false);
        }
      });
  }
}
