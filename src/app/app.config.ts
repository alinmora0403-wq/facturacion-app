import { clienteReducer } from './store/cliente/cliente.reducer';
import { ClienteEffects } from './store/cliente/cliente.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({
      cliente: clienteReducer,
    }),
    provideEffects([
      ClienteEffects,
    ])
  ],
};
