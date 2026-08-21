import { configureStore } from '@reduxjs/toolkit';
import { createLogger } from 'redux-logger';
import rootReducer from '../reducers';
import DevTools from '../containers/DevTools';
import api from '../middleware/api';

jest.mock('@reduxjs/toolkit', () => ({
  configureStore: jest.fn(),
}));

jest.mock('redux-logger', () => ({
  createLogger: jest.fn(() => 'mockLogger'),
}));

jest.mock('../reducers', () => 'mockRootReducer');
jest.mock('../containers/DevTools', () => ({
  instrument: jest.fn(() => 'mockDevToolsInstrument'),
}));
jest.mock('../middleware/api', () => 'mockApi');

describe('configureStore.dev.js', () => {
  let originalEnv;

  beforeEach(() => {
    originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';
    jest.clearAllMocks();
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
  });

  it('should configure the store with the correct parameters', () => {
    require('./configureStore.dev');

    expect(configureStore).toHaveBeenCalledWith({
      reducer: 'mockRootReducer',
      middleware: expect.any(Function),
      devTools: 'mockDevToolsInstrument',
      preloadedState: undefined,
    });

    const middleware = configureStore.mock.calls[0][0].middleware;
    const getDefaultMiddleware = jest.fn(() => ['defaultMiddleware']);
    expect(middleware(getDefaultMiddleware)).toEqual(['defaultMiddleware', 'mockApi', 'mockLogger']);
  });

  it('should disable DevTools in production', () => {
    process.env.NODE_ENV = 'production';
    require('./configureStore.dev');

    expect(configureStore).toHaveBeenCalledWith({
      reducer: 'mockRootReducer',
      middleware: expect.any(Function),
      devTools: false,
      preloadedState: undefined,
    });
  });

  it('should handle hot module replacement for reducers', () => {
    const mockHot = {
      accept: jest.fn((path, callback) => callback()),
    };
    const mockModule = { hot: mockHot };
    jest.mock('module', () => mockModule, { virtual: true });

    const mockStore = {
      replaceReducer: jest.fn(),
    };
    configureStore.mockReturnValue(mockStore);

    require('./configureStore.dev');

    expect(mockHot.accept).toHaveBeenCalledWith('../reducers', expect.any(Function));
    expect(mockStore.replace