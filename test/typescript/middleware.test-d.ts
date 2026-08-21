configureStore({
         reducer: ...,
         middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(customMiddleware)
       })