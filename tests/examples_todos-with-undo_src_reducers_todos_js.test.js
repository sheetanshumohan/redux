import { configureStore } from '@reduxjs/toolkit';
import undoableTodos, { addTodo, toggleTodo } from './todos';
import { describe, it, expect } from 'vitest';

describe('todos reducer', () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: undoableTodos });
  });

  it('should handle initial state', () => {
    const state = store.getState();
    expect(state.present.todos).toEqual([]);
  });

  it('should handle addTodo', () => {
    store.dispatch(addTodo(1, 'Test Todo'));
    const state = store.getState();
    expect(state.present.todos).toEqual([{ id: 1, text: 'Test Todo', completed: false }]);
  });

  it('should handle toggleTodo', () => {
    store.dispatch(addTodo(1, 'Test Todo'));
    store.dispatch(toggleTodo(1));
    let state = store.getState();
    expect(state.present.todos[0].completed).toBe(true);

    store.dispatch(toggleTodo(1));
    state = store.getState();
    expect(state.present.todos[0].completed).toBe(false);
  });

  it('should not toggleTodo if id does not exist', () => {
    store.dispatch(addTodo(1, 'Test Todo'));
    store.dispatch(toggleTodo(2));
    const state = store.getState();
    expect(state.present.todos[0].completed).toBe(false);
  });

  it('should handle undo', () => {
    store.dispatch(addTodo(1, 'Test Todo'));
    store.dispatch(toggleTodo(1));
    store.dispatch({ type: 'UNDO' });
    const state = store.getState();
    expect(state.present.todos[0].completed).toBe(false);
  });

  it('should handle redo', () => {
    store.dispatch(addTodo(1, 'Test Todo'));
    store.dispatch(toggleTodo(1));
    store.dispatch({ type: 'UNDO' });
    store.dispatch({ type: 'REDO' });
    const state = store.getState();
    expect(state.present.todos[0].completed).toBe(true);
  });
});