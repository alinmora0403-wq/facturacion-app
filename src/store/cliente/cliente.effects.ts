loadCliente$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadCliente),
    mergeMap(({ numero }) =>
      this.externos.buscarDni(numero).pipe(
        map(data => loadClienteSuccess({ data })),
        catchError(error => of(loadClienteError({ error })))
      )
    )
  )
);
