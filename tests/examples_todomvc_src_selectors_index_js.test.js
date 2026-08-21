import { createSelector } from '@reduxjs/toolkit';
import { getVisibleTodos, getCompletedTodoCount } from './index';
import { SHOW_ALL, SHOW_COMPLETED, SHOW_ACTIVE } from '../todos/types';

jest.mock('@reduxjs/toolkit', () => ({
  createSelector: jest.fn((inputSelectors, resultFunc) => {
    return (...args) => resultFunc(...inputSelectors.map(selector => selector(...args)));
  })
}));

describe('getVisibleTodos', () => {
  const mockState = {
    todos: {
      visibilityFilter: SHOW_ALL,
      items: [
        { id: 1, text: 'Todo 1', completed: false },
        { id: 2, text: 'Todo 2', completed: true },
        { id: 3, text: 'Todo 3', completed: false }
      ]
    }
  };

  it('should return all todos when visibility filter is SHOW_ALL', () => {
    mockState.todos.visibilityFilter = SHOW_ALL;
    const result = getVisibleTodos(mockState);
    expect(result).toEqual(mockState.todos.items);
  });

  it('should return only completed todos when visibility filter is SHOW_COMPLETED', () => {
    mockState.todos.visibilityFilter = SHOW_COMPLETED;
    const result = getVisibleTodos(mockState);
    expect(result).toEqual([{ id: 2, text: 'Todo 2', completed: true }]);
  });

  it('should return only active todos when visibility filter is SHOW_ACTIVE', () => {
    mockState.todos.visibilityFilter = SHOW_ACTIVE;
    const result = getVisibleTodos(mockState);
    expect(result).toEqual([
      { id: 1, text: 'Todo 1', completed: false },
      { id: 3, text: 'Todo 3', completed: false }
    ]);
  });

  it('should throw an error for unknown visibility filter', () => {
    mockState.todos.visibilityFilter = 'UNKNOWN_FILTER';
    expect(() => getVisibleTodos(mockState)).toThrow('Unknown filter: UNKNOWN_FILTER');
  });
});

describe('getCompletedTodoCount', () => {
  const mockState = {
    todos: {
      items: [
        { id: 1, text: 'Todo 1', completed: false },
        { id: 2, text: 'Todo 2', completed: true },
        { id: 3, text: 'Todo 3', completed: true }
      ]
    }