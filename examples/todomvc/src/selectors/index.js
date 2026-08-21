import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';
import { SHOW_ALL, SHOW_COMPLETED, SHOW_ACTIVE } from '../todos/types';

const getVisibilityFilter = (state: RootState) => state.todos.visibilityFilter;
const getTodos = (state: RootState) => state.todos.items;

export const getVisibleTodos = createSelector(
  [getVisibilityFilter, getTodos],
  (visibilityFilter, todos) => {
    switch (visibilityFilter) {
      case SHOW_ALL:
        return todos;
      case SHOW_COMPLETED:
        return todos.filter(t => t.completed);
      case SHOW_ACTIVE:
        return todos.filter(t => !t.completed);
      default:
        throw new Error('Unknown filter: ' + visibilityFilter);
    }
  }
);

export const getCompletedTodoCount = createSelector([getTodos], todos =>
  todos.reduce((count, todo) => (todo.completed ? count + 1 : count), 0)
);