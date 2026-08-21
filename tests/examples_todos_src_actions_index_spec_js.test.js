import { describe, it, expect } from 'vitest';
import { addTodo, setVisibilityFilter, toggleTodo } from '../features/todos/todosSlice';

describe('todo actions', () => {
  it('addTodo should create addTodo action', () => {
    expect(addTodo({
      id: 0,
      text: 'Use Redux'
    })).toEqual({
      type: 'todos/addTodo',
      payload: {
        id: 0,
        text: 'Use Redux'
      }
    });
  });

  it('setVisibilityFilter should create setVisibilityFilter action', () => {
    expect(setVisibilityFilter('active')).toEqual({
      type: 'todos/setVisibilityFilter',
      payload: 'active'
    });
  });

  it('toggleTodo should create toggleTodo action', () => {
    expect(toggleTodo(1)).toEqual({
      type: 'todos/toggleTodo',
      payload: 1
    });
  });
});