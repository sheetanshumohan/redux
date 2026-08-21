import { configureStore } from '@reduxjs/toolkit';
import { jest } from '@jest/globals';
import rootReducer from '../reducers';
import store from './configureStore';

jest.mock('@reduxjs/toolkit', () => ({
  configureStore: jest.fn(),
}));

jest.mock('../reducers', () => jest.fn());

describe('configureStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should configure the store with the rootReducer', () => {
    expect(configureStore).toHaveBeenCalledWith({
      reducer: rootReducer,
      middleware: expect.any(Function),
      preloadedState: {},
      devTools: process.env.NODE_ENV !== 'production',
    });
  });

  it('should enable devTools in non-production environments', () => {
    process.env.NODE_ENV = 'development';
    require('./configureStore');
    expect(configureStore).toHaveBeenCalledWith(
      expect.objectContaining({
        devTools: true,
      })
    );
  });

  it('should disable devTools in production environment', () => {
    process.env.NODE_ENV = 'production';
    require('./configureStore');
    expect(configureStore).toHaveBeenCalledWith(
      expect.objectContaining({
        devTools: false,
      })
    );
  });

  it('should replace the reducer when module.hot is enabled', () => {
    const mockHot = {
      accept: jest.fn((path, callback) => callback()),
    };
    module.hot = mockHot;
    const newRootReducer = jest.fn();
    jest.mock('../reducers', () => ({
      default: newRootReducer,
    }));

    require('./configureStore');

    expect(mockHot.accept).toHaveBeenCalledWith('../reducers', expect.any(Function));
    expect(store.replaceReducer).toHaveBeenCalledWith(newRootReducer);
  });

  it('should not replace the reducer when module.hot is not enabled', () => {
    module.hot = undefined;
    require('./configureStore');
    expect(store.replaceReducer).not.toHaveBeenCalled();
  });
});