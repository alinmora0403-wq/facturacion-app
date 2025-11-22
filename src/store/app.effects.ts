import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { buscarCliente, clienteEncontrado, clienteNoEncontrado } from './cliente.actions';
import { map, switchMap, catchError, of } from 'rxjs';

@Injectable()
export class ClienteEffects {
  constructor(private actions$: Actions) {}

  buscarCliente$ = createEffect(() =>
    this.actions$.pipe(
      ofType(buscarCliente),
      switchMap(({ dni }) =>
        of({ nombre: 'Cliente Demo', dni }).pipe(
          map((cliente) => clienteEncontrado({ cliente })),
          catchError(() => of(clienteNoEncontrado()))
        )
      )
    )
  );
}
