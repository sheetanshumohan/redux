import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../reducers'; // This will be replaced with slices in the new structure
import api from '../middleware/api'; // Assuming this is a custom middleware that needs to be integrated

const store = configureStore({
  reducer: rootReducer, // This will eventually be replaced with a combined slice reducer
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api), // Add custom middleware here
  preloadedState: {}, // You can pass initial state here if needed
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;