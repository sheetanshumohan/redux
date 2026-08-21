<think>
Here's a thinking process:

1.  **Analyze the Input:**
   - **File Path:** `examples/shopping-cart/src/actions/index.js`
   - **Original Code:** Legacy Redux actions using string constants, action creators, and thunk functions.
   - **Dependencies:** `shop` API module, `types` constants.
   - **Actions:**
     - `receiveProducts`: Simple action creator for `RECEIVE_PRODUCTS`.
     - `getAllProducts`: Thunk that fetches products via `shop.getProducts` and dispatches `receiveProducts`.
     - `addToCartUnsafe`: Simple action creator for `ADD_TO_CART`.
     - `addToCart`: Thunk that checks inventory in state before dispatching `addToCartUnsafe`.
     - `checkout`: Thunk that dispatches `CHECKOUT_REQUEST`, calls `shop.buyProducts`, then dispatches `CHECKOUT_SUCCESS` (or `CHECKOUT_FAILURE` commented out).
   - **Goal:** Migrate to modern Redux Toolkit (RTK 2.x) with TypeScript, Slice-based structure, `createAsyncThunk`, `createSlice`, strict typing, and idiomatic patterns.

2.  **Identify Target Architecture:**
   - Feature: `shopping-cart` or `products`/`cart`. Given the actions, it covers both products fetching and cart operations. I'll structure it as `src/features/cart/cartSlice.ts` or `src/features/shopping/shoppingSlice.ts`. Let's go with `src/features/cart/cartSlice.ts` as it's a shopping cart example. Actually, the prompt says `src/features/<feature_name>/<feature>Slice.ts`. I'll use `cart` as the feature name.
   - Need to define types for products, cart, state.
   - Convert actions to `createSlice` reducers.
   - Convert thunks to `createAsyncThunk`.
   - Handle async states (pending, fulfilled, rejected) in `extraReducers`.
   - Use Immer for mutations.
   - Export typed hooks/selectors if needed, but the prompt focuses on the slice file.
   - The prompt says "Output ONLY the raw transformed code without markdown fences or explanations."

3.  **Determine State Shape & Types:**
   From the original code:
   - `getState().products.byId[productId].inventory` -> Products are stored in a normalized `byId` map.
   - `getState().cart` -> Cart