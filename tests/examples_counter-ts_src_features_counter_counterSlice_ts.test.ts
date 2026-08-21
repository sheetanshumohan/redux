import { configureStore } from '@reduxjs/toolkit';
import { counterSlice, incrementAsync, increment, decrement, incrementByAmount, selectCount, incrementIfOdd } from './counterSlice';
import { fetchCount } from './counterAPI';
import { RootState } from '../../app/store';

jest.mock('./counterAPI');

describe('counterSlice', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        counter: counterSlice.reducer,
      },
    });
  });

  test('should handle initial state', () => {
    expect(store.getState().counter).toEqual({ value: 0, status: 'idle' });
  });

  test('should handle increment', () => {
    store.dispatch(increment());
    expect(store.getState().counter.value).toBe(1);
  });

  test('should handle decrement', () => {
    store.dispatch(decrement());
    expect(store.getState().counter.value).toBe(-1);
  });

  test('should handle incrementByAmount', () => {
    store.dispatch(incrementByAmount(5));
    expect(store.getState().counter.value).toBe(5);
  });

  test('should handle incrementAsync fulfilled', async () => {
    (fetchCount as jest.Mock).mockResolvedValueOnce({ data: 10 });
    await store.dispatch(incrementAsync(5));
    expect(store.getState().counter.value).toBe(10);
    expect(store.getState().counter.status).toBe('idle');
  });

  test('should handle incrementAsync rejected', async () => {
    (fetchCount as jest.Mock).mockRejectedValueOnce(new Error('Failed to fetch count'));
    await store.dispatch(incrementAsync(5));
    expect(store.getState().counter.status).toBe('failed');
  });

  test('should handle incrementIfOdd when current value is odd', () => {
    store.dispatch(incrementByAmount(1)); // make it odd
    store.dispatch(incrementIfOdd(5));
    expect(store.getState().counter.value).toBe(6);
  });

  test('should not incrementIfOdd when current value is even', () => {
    store.dispatch(incrementIfOdd(5));
    expect(store.getState().counter.value).toBe(0);
  });

  test('should select count', () => {
    store.dispatch(incrementByAmount(3));
    const state: RootState = store.getState();
    expect(selectCount(state)).toBe(3);
  });
});