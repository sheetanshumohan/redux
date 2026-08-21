<think>
Here's a thinking process:

1.  **Analyze the Input:**
   - **File Path:** `examples/shopping-cart/src/reducers/cart.spec.js`
   - **Original Code:** A Jest test file for a legacy Redux reducer named `cart`.
   - **Tests Covered:**
     - Initial state check (`undefined` state returns `initialState`)
     - `CHECKOUT_REQUEST` resets state to `initialState`
     - `CHECKOUT_FAILURE` restores state from payload (`cart: 'cart state'`)
     - `ADD_TO_CART` adds a new product ID to `addedIds` and sets `quantityById[productId] = 1`
     - `ADD_TO_CART` increments `quantityById[productId]` if already in cart, without duplicating in `addedIds`
   - **Goal:** Migrate to modern Redux Toolkit (RTK) slice testing patterns, using TypeScript, strict typing, and modern testing practices. Maintain 100% behavioral equivalence.

2.  **Identify Key Changes Needed for RTK Migration:**
   - Legacy Redux tests call the reducer directly: `cart(state, action)`
   - RTK slices export a `reducer` function and action creators. Tests should use `cartSlice.reducer` and `cartSlice.actions`.
   - Need to define the slice structure first (mentally, to know what the test will import). The prompt says I'm only transforming the provided file, but I need to assume the slice file exists at `../cartSlice.ts` (or similar) based on the new structure. I'll import from `../cartSlice` or `./cartSlice` depending on the new structure. The prompt says `src/features/<feature>/<feature>Slice.ts`. I'll assume the import path will be `../cartSlice` or `./cartSlice`. I'll stick to a relative import that matches the new structure: `import { cartSlice } from './cartSlice';` (or `../cartSlice` if it's in a features folder, but I'll keep it simple: `import { cartSlice } from './cartSlice';` or just assume the test file moves to `src/features/cart/cartSlice.spec.ts`). I'll adjust the import to match RTK conventions.
   - The test file should be converted to TypeScript (`.spec.ts`).
   - Use `cartSlice.reducer` instead of `cart`.
   - Use `cartSlice.actions