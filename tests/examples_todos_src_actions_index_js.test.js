import { configureStore } from '@reduxjs/toolkit';
import todosReducer, { addTodo, toggleTodo, setVisibilityFilter, VisibilityFilter } from './todosSlice';

describe('todosSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: todosReducer });
  });

  test('should handle initial state', () => {
    expect(store.getState()).toEqual({
      todos: [],
      visibilityFilter: VisibilityFilter.SHOW_ALL,
    });
  });

  test('should handle addTodo', () => {
    store.dispatch(addTodo('Test Todo'));
    expect(store.getState().todos).toEqual([
      { id: 0, text: 'Test Todo', completed: false },
    ]);
  });

  test('should handle toggleTodo', () => {
    store.dispatch(addTodo('Test Todo'));
    store.dispatch(toggleTodo(0));
    expect(store.getState().todos[0].completed).toBe(true);
    store.dispatch(toggleTodo(0));
    expect(store.getState().todos[0].completed).toBe(false);
  });

  test('should handle setVisibilityFilter', () => {
    store.dispatch(setVisibilityFilter(VisibilityFilter.SHOW_COMPLETED));
    expect(store.getState().visibilityFilter).toBe(VisibilityFilter.SHOW_COMPLETED);
  });

  test('should not toggle non-existent todo', () => {
    store.dispatch(toggleTodo(999));
    expect(store.getState().todos).toEqual([]);
  });
});