import { describe, it, expect } from 'vitest';
import { combineReducers } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todosSlice';
import visibilityFilterReducer from '../features/visibilityFilter/visibilityFilterSlice';
import rootReducer from './index';

vi.mock('../features/todos/todosSlice', () => ({
  default: vi.fn(() => 'todosReducerResult'),
}));

vi.mock('../features/visibilityFilter/visibilityFilterSlice', () => ({
  default: vi.fn(() => 'visibilityFilterReducerResult'),
}));

describe('rootReducer', () => {
  it('should combine todos and visibilityFilter reducers', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      todos: 'todosReducerResult',
      visibilityFilter: 'visibilityFilterReducerResult',
    });
  });

  it('should handle actions for todos reducer', () => {
    const action = { type: 'todos/someAction' };
    const state = rootReducer(undefined, action);
    expect(todosReducer).toHaveBeenCalledWith(undefined, action);
    expect(state.todos).toBe('todosReducerResult');
  });

  it('should handle actions for visibilityFilter reducer', () => {
    const action = { type: 'visibilityFilter/someAction' };
    const state = rootReducer(undefined, action);
    expect(visibilityFilterReducer).toHaveBeenCalledWith(undefined, action);
    expect(state.visibilityFilter).toBe('visibilityFilterReducerResult');
  });

  it('should return the initial state when action type is unknown', () => {
    const action = { type: 'unknownAction' };
    const initialState = rootReducer(undefined, action);
    expect(initialState).toEqual({
      todos: 'todosReducerResult',
      visibilityFilter: 'visibilityFilterReducerResult',
    });
  });
});