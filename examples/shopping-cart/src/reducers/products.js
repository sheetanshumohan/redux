<think>
Here's a thinking process:

1.  **Analyze the Input:**
   - **File Path:** `examples/shopping-cart/src/reducers/products.js`
   - **Original Code:** Legacy Redux reducer using `combineReducers`, switch-case reducers (`products`, `byId`, `visibleIds`), action constants (`RECEIVE_PRODUCTS`, `ADD_TO_CART`), and selector functions (`getProduct`, `getVisibleProducts`).
   - **Goal:** Migrate to modern Redux Toolkit (RTK 2.x) with TypeScript, Slice-based structure, React-Redux hooks, strict typing, and follow the architectural guidelines provided.

2.  **Identify Key Components in Original Code:**
   - `products` reducer: Handles `ADD_TO_CART`, decrements `inventory` by 1.
   - `byId` reducer: Handles `RECEIVE_PRODUCTS` (maps products to an object by ID), and delegates to `products` reducer for each product when `productId` is present in the action.
   - `visibleIds` reducer: Handles `RECEIVE_PRODUCTS`, maps products to an array of IDs.
   - `combineReducers`: Combines `byId` and `visibleIds`.
   - Selectors: `getProduct(state, id)`, `getVisibleProducts(state)`.
   - Action Types: `RECEIVE_PRODUCTS`, `ADD_TO_CART`.

3.  **Map to RTK Architecture:**
   - Need to create a slice: `productsSlice.ts`
   - State shape: `{ byId: Record<string, Product>, visibleIds: string[] }`
   - Actions: `receiveProducts`, `addToCart`
   - Reducers: `receiveProducts`, `addToCart`
   - Selectors: `getProduct`, `getVisibleProducts` (using `createSelector`)
   - Types: Define `Product`, `ProductsState`, `RootState`, `AppDispatch`
   - File structure: The prompt asks to transform the provided file. I'll output the modernized slice file, but I should also include the necessary types and selectors in the same file or structure it as requested. The prompt says "Output ONLY the raw transformed code without markdown fences or explanations." I'll create a single cohesive file that represents the modernized slice, types, and selectors, following RTK best practices.

   Let's design the state and slice:
   ```typescript
   import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
   import type { RootState } from '../../app/store'; // Assuming standard path, but I'll keep it generic