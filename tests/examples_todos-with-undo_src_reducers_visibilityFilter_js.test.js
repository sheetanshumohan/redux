import { configureStore } from '@reduxjs/toolkit';
import visibilityFilterReducer, { setVisibilityFilter } from './visibilityFilter';

describe('visibilityFilter reducer', () => {
  let store;

  beforeEach(() => {
    store = configureStore({
      reducer: visibilityFilterReducer,
    });
  });

  it('should return the initial state', () => {
    expect(store.getState()).toBe('SHOW_ALL');
  });

  it('should handle setVisibilityFilter to SHOW_COMPLETED', () => {
    store.dispatch(setVisibilityFilter('SHOW_COMPLETED'));
    expect(store.getState()).toBe('SHOW_COMPLETED');
  });

  it('should handle setVisibilityFilter to SHOW_ACTIVE', () => {
    store.dispatch(setVisibilityFilter('SHOW_ACTIVE'));
    expect(store.getState()).toBe('SHOW_ACTIVE');
  });

  it('should handle setVisibilityFilter to SHOW_ALL', () => {
    store.dispatch(setVisibilityFilter('SHOW_ALL'));
    expect(store.getState()).toBe('SHOW_ALL');
  });

  it('should throw an error if an invalid filter is set', () => {
    expect(() => {
      store.dispatch(setVisibilityFilter('INVALID_FILTER'));
    }).toThrow();
  });
});