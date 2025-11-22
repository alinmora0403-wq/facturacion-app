@Injectable({ providedIn: 'root' })
export class ExternosService {
  private api = 'https://api.apis.net.pe';

  constructor(private http: HttpClient) {}

  buscarDni(dni: string) {
    return this.http.get(`${this.api}/v2/reniec/dni?numero=${dni}`);
  }

  buscarRuc(ruc: string) {
    return this.http.get(`${this.api}/v2/sunat/ruc?numero=${ruc}`);
  }

  tipoCambio() {
    return this.http.get(`${this.api}/v1/tipo-cambio`);
  }
}
