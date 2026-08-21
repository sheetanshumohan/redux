import { configureStore } from '@reduxjs/toolkit';
import todosReducer, {
  addTodo,
  deleteTodo,
  editTodo,
  completeTodo,
  completeAllTodos,
  clearCompleted,
  setVisibilityFilter,
} from './todosSlice';

describe('todosSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: todosReducer });
  });

  test('should handle initial state', () => {
    expect(store.getState()).toEqual({
      todos: [],
      visibilityFilter: 'SHOW_ALL',
    });
  });

  test('should handle addTodo', () => {
    store.dispatch(addTodo('Test Todo'));
    expect(store.getState().todos).toEqual([
      { id: 1, text: 'Test Todo', completed: false },
    ]);
  });

  test('should handle deleteTodo', () => {
    store.dispatch(addTodo('Test Todo'));
    store.dispatch(deleteTodo(1));
    expect(store.getState().todos).toEqual([]);
  });

  test('should handle editTodo', () => {
    store.dispatch(addTodo('Test Todo'));
    store.dispatch(editTodo({ id: 1, text: 'Updated Todo' }));
    expect(store.getState().todos).toEqual([
      { id: 1, text: 'Updated Todo', completed: false },
    ]);
  });

  test('should handle completeTodo', () => {
    store.dispatch(addTodo('Test Todo'));
    store.dispatch(completeTodo(1));
    expect(store.getState().todos).toEqual([
      { id: 1, text: 'Test Todo', completed: true },
    ]);
  });

  test('should handle completeAllTodos', () => {
    store.dispatch(addTodo('Test Todo 1'));
    store.dispatch(addTodo('Test Todo 2'));
    store.dispatch(completeAllTodos());
    expect(store.getState().todos).toEqual([
      { id: 1, text: 'Test Todo 1', completed: true },
      { id: 2, text: 'Test Todo 2', completed: true },
    ]);
    store.dispatch(completeAllTodos());
    expect(store.getState().todos).toEqual([
      { id: 1, text: 'Test Todo 1', completed: false },
      { id: 2, text: 'Test Todo 2', completed: false },
    ]);
  });

  test('should handle clearCompleted', () => {
    store.dispatch(addTodo('Test Todo 1'));
    store.dispatch(addTodo('Test Todo 2'));
    store.dispatch(completeTodo(1));
    store.dispatch(clearCompleted());
    expect(store.getState().todos).toEqual([
      { id: 2, text: 'Test Todo 2', completed: false },
    ]);
  });

  test('should