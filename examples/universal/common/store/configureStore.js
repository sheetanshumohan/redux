import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../reducers'; // This will be replaced with slices in the new structure

const store = configureStore({
  reducer: rootReducer, // This will be replaced with a combined reducer from slices
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
    }),
  preloadedState: {}, // Adjust as necessary for initial state
  devTools: process.env.NODE_ENV !== 'production',
});

if (process.env.NODE_ENV !== 'production' && module.hot) {
  module.hot.accept('../reducers', () => {
    const newRootReducer = require('../reducers').default;
    store.replaceReducer(newRootReducer);
  });
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;