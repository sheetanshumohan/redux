// File Path: src/features/todos/todosSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

let nextTodoId = 0;

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodosState {
  todos: Todo[];
  visibilityFilter: VisibilityFilter;
}

export enum VisibilityFilter {
  SHOW_ALL = 'SHOW_ALL',
  SHOW_COMPLETED = 'SHOW_COMPLETED',
  SHOW_ACTIVE = 'SHOW_ACTIVE'
}

const initialState: TodosState = {
  todos: [],
  visibilityFilter: VisibilityFilter.SHOW_ALL,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.todos.push({
        id: nextTodoId++,
        text: action.payload,
        completed: false,
      });
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    setVisibilityFilter: (state, action: PayloadAction<VisibilityFilter>) => {
      state.visibilityFilter = action.payload;
    },
  },
});

export const { addTodo, toggleTodo, setVisibilityFilter } = todosSlice.actions;

export default todosSlice.reducer;