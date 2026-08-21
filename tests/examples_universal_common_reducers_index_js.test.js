import { describe, it, expect, vi } from 'vitest';
import { combineReducers } from '@reduxjs/toolkit';
import rootReducer from '../../../universal/common/reducers/index';
import counterReducer from '../../features/counter/counterSlice';

vi.mock('@reduxjs/toolkit', () => ({
  combineReducers: vi.fn(),
}));

vi.mock('../../features/counter/counterSlice', () => ({
  default: vi.fn(),
}));

describe('rootReducer', () => {
  it('should call combineReducers with the correct reducers', () => {
    rootReducer();
    expect(combineReducers).toHaveBeenCalledWith({
      counter: counterReducer,
    });
  });

  it('should return the result of combineReducers', () => {
    const mockCombinedReducer = vi.fn();
    combineReducers.mockReturnValue(mockCombinedReducer);

    const result = rootReducer();

    expect(result).toBe(mockCombinedReducer);
  });
});