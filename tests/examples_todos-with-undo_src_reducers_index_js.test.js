import { describe, it, expect, vi } from 'vitest';
import { combineReducers } from '@reduxjs/toolkit';
import rootReducer from './index';
import todosReducer from '../features/todos/todosSlice';
import visibilityFilterReducer from '../features/visibilityFilter/visibilityFilterSlice';

vi.mock('../features/todos/todosSlice', () => ({
  default: vi.fn(() => 'todosReducerResult'),
}));

vi.mock('../features/visibilityFilter/visibilityFilterSlice', () => ({
  default: vi.fn(() => 'visibilityFilterReducerResult'),
}));

describe('rootReducer', () => {
  it('should combine reducers correctly', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      todos: 'todosReducerResult',
      visibilityFilter: 'visibilityFilterReducerResult',
    });
  });

  it('should call todosReducer with the correct arguments', () => {
    const action = { type: 'TEST_ACTION' };
    const state = { todos: 'initialTodosState', visibilityFilter: 'initialVisibilityFilterState' };
    rootReducer(state, action);
    expect(todosReducer).toHaveBeenCalledWith('initialTodosState', action);
  });

  it('should call visibilityFilterReducer with the correct arguments', () => {
    const action = { type: 'TEST_ACTION' };
    const state = { todos: 'initialTodosState', visibilityFilter: 'initialVisibilityFilterState' };
    rootReducer(state, action);
    expect(visibilityFilterReducer).toHaveBeenCalledWith('initialVisibilityFilterState', action);
  });
});