import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class FacturasService {
  constructor(private http: HttpClient) {}
  crear(payload: any) {
    return this.http.post('/api/factura', payload).toPromise();
  }
}
