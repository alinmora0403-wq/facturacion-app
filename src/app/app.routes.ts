import { Routes } from '@angular/router';
import { FacturaComponent } from './pages/factura/factura.component';

export const routes: Routes = [
  { path: 'factura', component: FacturaComponent },
  { path: '**', redirectTo: 'factura' }
];
