import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import { store } from './store';

jest.mock('@reduxjs/toolkit', () => ({
  configureStore: jest.fn(),
}));

jest.mock('../features/counter/counterSlice', () => jest.fn());

describe('store configuration', () => {
  it('should configure the store with the counter reducer', () => {
    expect(configureStore).toHaveBeenCalledWith({
      reducer: {
        counter: counterReducer,
      },
    });
  });

  it('should export the store', () => {
    expect(store).toBeDefined();
  });

  it('should define RootState type correctly', () => {
    type ExpectedRootState = ReturnType<typeof store.getState>;
    let rootState: ExpectedRootState;
    expect(typeof rootState).toBe('object');
  });

  it('should define AppDispatch type correctly', () => {
    type ExpectedAppDispatch = typeof store.dispatch;
    let appDispatch: ExpectedAppDispatch;
    expect(typeof appDispatch).toBe('function');
  });
});