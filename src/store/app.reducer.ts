import { createReducer, on } from '@ngrx/store';
import { buscarCliente, clienteEncontrado, clienteNoEncontrado } from './cliente.actions';

export interface ClienteState {
  loading: boolean;
  data: any | null;
}

export const initialState: ClienteState = {
  loading: false,
  data: null,
};

export const clienteReducer = createReducer(
  initialState,

  on(buscarCliente, (state) => ({
    ...state,
    loading: true,
  })),

  on(clienteEncontrado, (state, { cliente }) => ({
    loading: false,
    data: cliente,
  })),

  on(clienteNoEncontrado, (state) => ({
    loading: false,
    data: null,
  }))
);
