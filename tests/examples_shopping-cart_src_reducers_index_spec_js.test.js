import { describe, it, expect } from 'vitest';
import { getTotal, getCartProducts } from './index';

interface Product {
  id: number;
  title: string;
  price: number;
  inventory: number;
}

interface RootState {
  cart: {
    addedIds: number[];
    quantityById: Record<number, number>;
  };
  products: {
    byId: Record<number, Product>;
    visibleIds: number[];
  };
}

describe('cart selectors', () => {
  describe('getTotal', () => {
    it('should return total price calculated from cart items and product prices', () => {
      const state: RootState = {
        cart: {
          addedIds: [1, 2, 3],
          quantityById: {
            1: 4,
            2: 2,
            3: 1,
          },
        },
        products: {
          byId