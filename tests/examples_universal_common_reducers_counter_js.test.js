import { describe, it, expect } from 'vitest';
import counterReducer, { setCounter, incrementCounter, decrementCounter } from './counterSlice';

describe('counterSlice reducer', () => {
  it('should return the initial state', () => {
    expect(counterReducer(undefined, { type: undefined })).toEqual({ value: 0 });
  });

  it('should handle setCounter', () => {
    const initialState = { value: 0 };
    const action = setCounter(5);
    const expectedState = { value: 5 };
    expect(counterReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle incrementCounter', () => {
    const initialState = { value: 0 };
    const action = incrementCounter();
    const expectedState = { value: 1 };
    expect(counterReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle decrementCounter', () => {
    const initialState = { value: 0 };
    const action = decrementCounter();
    const expectedState = { value: -1 };
    expect(counterReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle incrementCounter from a non-zero state', () => {
    const initialState = { value: 10 };
    const action = incrementCounter();
    const expectedState = { value: 11 };
    expect(counterReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle decrementCounter from a non-zero state', () => {
    const initialState = { value: 10 };
    const action = decrementCounter();
    const expectedState = { value: 9 };
    expect(counterReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle setCounter with negative value', () => {
    const initialState = { value: 0 };
    const action = setCounter(-5);
    const expectedState = { value: -5 };
    expect(counterReducer(initialState, action)).toEqual(expectedState);
  });
});