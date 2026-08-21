import { configureStore } from '@reduxjs/toolkit';
import todosReducer, {
  addTodo,
  deleteTodo,
  editTodo,
  completeTodo,
  completeAllTodos,
  clearCompleted,
} from './todosSlice';

describe('todosSlice', () => {
  let store;

  beforeEach(() => {
    store = configureStore({ reducer: todosReducer });
  });

  test('should return the initial state', () => {
    expect(store.getState()).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0,
      },
    ]);
  });

  test('should handle addTodo', () => {
    store.dispatch(addTodo.prepare('Learn Testing').payload);
    expect(store.getState()).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0,
      },
      {
        text: 'Learn Testing',
        completed: false,
        id: 1,
      },
    ]);
  });

  test('should handle deleteTodo', () => {
    store.dispatch(deleteTodo({ id: 0 }));
    expect(store.getState()).toEqual([]);
  });

  test('should handle editTodo', () => {
    store.dispatch(editTodo({ id: 0, text: 'Use Redux Toolkit' }));
    expect(store.getState()).toEqual([
      {
        text: 'Use Redux Toolkit',
        completed: false,
        id: 0,
      },
    ]);
  });

  test('should handle completeTodo', () => {
    store.dispatch(completeTodo({ id: 0 }));
    expect(store.getState()).toEqual([
      {
        text: 'Use Redux',
        completed: true,
        id: 0,
      },
    ]);
  });

  test('should handle completeAllTodos', () => {
    store.dispatch(addTodo.prepare('Learn Testing').payload);
    store.dispatch(completeAllTodos());
    expect(store.getState()).toEqual([
      {
        text: 'Use Redux',
        completed: true,
        id: 0,
      },
      {
        text: 'Learn Testing',
        completed: true,
        id: 1,
      },
    ]);
    store.dispatch(completeAllTodos());
    expect(store.getState()).toEqual([
      {
        text: 'Use Redux',
        completed: false,
        id: 0,
      },
      {
        text: 'Learn Testing',
        completed: false,
        id: 1,
      },
    ]);
  });

  test('should handle clearCompleted', () => {
    store.dispatch(completeTodo({ id: 0 }));
    store.dispatch(clearCompleted());
    expect(store.getState()).toEqual([]);
  });
});