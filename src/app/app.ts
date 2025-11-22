import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { startLoading } from './store/app.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>Factura App</h1>
    <button (click)="test()">Probar NgRx</button>
  `
})
export class App {
  constructor(private store: Store) {}

  test() {
    this.store.dispatch(startLoading());
  }
}
