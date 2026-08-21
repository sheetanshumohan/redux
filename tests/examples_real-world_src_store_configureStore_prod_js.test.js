import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../reducers';
import api from '../middleware/api';
import store from './configureStore.prod';

jest.mock('@reduxjs/toolkit', () => ({
  configureStore: jest.fn(),
}));

jest.mock('../reducers', () => jest.fn());
jest.mock('../middleware/api', () => jest.fn());

describe('configureStore.prod', () => {
  it('should configure the store with rootReducer and api middleware', () => {
    const mockGetDefaultMiddleware = jest.fn().mockReturnValue([]);
    const mockConfigureStore = jest.fn();
    configureStore.mockImplementation(({ reducer, middleware, preloadedState }) => {
      expect(reducer).toBe(rootReducer);
      expect(middleware(mockGetDefaultMiddleware)).toContain(api);
      expect(preloadedState).toEqual({});
      return mockConfigureStore;
    });

    const result = require('./configureStore.prod').default;
    expect(result).toBe(mockConfigureStore);
  });

  it('should export RootState and AppDispatch types', () => {
    const { RootState, AppDispatch } = require('./configureStore.prod');
    expect(typeof RootState).toBe('function');
    expect(typeof AppDispatch).toBe('function');
  });
});