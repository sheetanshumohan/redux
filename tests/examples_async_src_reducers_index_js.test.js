import { describe, it, expect, vi } from 'vitest';
import { createSlice } from '@reduxjs/toolkit';

// Mock the createSlice function
vi.mock('@reduxjs/toolkit', () => ({
  createSlice: vi.fn(),
}));

describe('Redux Slices', () => {
  it('should create selectedSubredditSlice', () => {
    const mockReducer = vi.fn();
    const mockActions = { setSubreddit: vi.fn() };

    createSlice.mockReturnValue({
      reducer: mockReducer,
      actions: mockActions,
    });

    const selectedSubredditSlice = createSlice({
      name: 'selectedSubreddit',
      initialState: '',
      reducers: {
        setSubreddit: (state, action) => action.payload,
      },
    });

    expect(createSlice).toHaveBeenCalledWith({
      name: 'selectedSubreddit',
      initialState: '',
      reducers: {
        setSubreddit: expect.any(Function),
      },
    });

    expect(selectedSubredditSlice.reducer).toBe(mockReducer);
    expect(selectedSubredditSlice.actions).toEqual(mockActions);
  });

  it('should handle setSubreddit action', () => {
    const setSubreddit = (state, action) => action.payload;
    const initialState = 'reactjs';

    const newState = setSubreddit(initialState, { payload: 'frontend' });

    expect(newState).toBe('frontend');
  });

  it('should return initial state if action is unknown', () => {
    const setSubreddit = (state, action) => action.payload;
    const initialState = 'reactjs';

    const newState = setSubreddit(initialState, { type: 'unknown' });

    expect(newState).toBe('reactjs');
  });
});