import { configureStore } from '@reduxjs/toolkit';
import counterReducer, { set, increment, decrement, incrementIfOdd, incrementAsync, selectCounter } from './counterSlice';
import { RootState } from '../../app/store';
import { vi } from 'vitest';

describe('counterSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        counter: counterReducer,
      },
    });
  });

  test('should return the initial state', () => {
    expect(store.getState().counter.value).toBe(0);
  });

  test('should handle set', () => {
    store.dispatch(set(5));
    expect(store.getState().counter.value).toBe(5);
  });

  test('should handle increment', () => {
    store.dispatch(increment());
    expect(store.getState().counter.value).toBe(1);
  });

  test('should handle decrement', () => {
    store.dispatch(decrement());
    expect(store.getState().counter.value).toBe(-1);
  });

  test('should handle incrementIfOdd when value is odd', () => {
    store.dispatch(set(3));
    store.dispatch(incrementIfOdd());
    expect(store.getState().counter.value).toBe(4);
  });

  test('should not incrementIfOdd when value is even', () => {
    store.dispatch(set(4));
    store.dispatch(incrementIfOdd());
    expect(store.getState().counter.value).toBe(4);
  });

  test('should handle incrementAsync', async () => {
    vi.useFakeTimers();
    const dispatchSpy = vi.spyOn(store, 'dispatch');
    await store.dispatch(incrementAsync(1000));
    vi.runAllTimers();
    expect(dispatchSpy).toHaveBeenCalledWith(increment());
    expect(store.getState().counter.value).toBe(1);
    vi.useRealTimers();
  });

  test('selectCounter should return the current counter value', () => {
    store.dispatch(set(10));
    const result = selectCounter(store.getState() as RootState);
    expect(result).toBe(10);
  });
});