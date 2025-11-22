import { createAction, props } from '@ngrx/store';

export const buscarCliente = createAction(
  '[Cliente] Buscar Cliente',
  props<{ dni: string }>()
);

export const clienteEncontrado = createAction(
  '[Cliente] Cliente Encontrado',
  props<{ cliente: any }>()
);

export const clienteNoEncontrado = createAction(
  '[Cliente] Cliente No Encontrado'
);
