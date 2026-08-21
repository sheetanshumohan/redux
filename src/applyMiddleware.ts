import { applyMiddleware as rtkApplyMiddleware, type Middleware, type StoreEnhancer } from '@reduxjs/toolkit';

/**
 * @deprecated Use `configureStore` from `@reduxjs/toolkit` which configures middleware internally.
 * This utility is retained solely for backward‑compatibility with legacy imports.
 */
export const applyMiddleware = (...middlewares: Middleware[]): StoreEnhancer =>
  rtkApplyMiddleware(...middlewares);