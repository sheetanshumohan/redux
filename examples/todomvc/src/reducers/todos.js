// File Path: src/features/todos/todosSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Todo {
  text: string;
  completed: boolean;
  id: number;
}

const initialState: Todo[] = [
  {
    text: 'Use Redux',
    completed: false,
    id: 0,
  },
];

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<{ text: string }>) {
        const newId = state.reduce((maxId, todo) => Math.max(todo.id, maxId), -1) + 1;
        state.push({
          id: newId,
          completed: false,
          text: action.payload.text,
        });
      },
      prepare(text: string) {
        return { payload: { text } };
      },
    },
    deleteTodo: (state, action: PayloadAction<{ id: number }>) => {
      return state.filter(todo => todo.id !== action.payload.id);
    },
    editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => {
      const todo = state.find(todo => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },
    completeTodo: (state, action: PayloadAction<{ id: number }>) => {
      const todo = state.find(todo => todo.id === action.payload.id);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    completeAllTodos: (state) => {
      const areAllMarked = state.every(todo => todo.completed);
      state.forEach(todo => {
        todo.completed = !areAllMarked;
      });
    },
    clearCompleted: (state) => {
      return state.filter(todo => !todo.completed);
    },
  },
});

export const {
  addTodo,
  deleteTodo,
  editTodo,
  completeTodo,
  completeAllTodos,
  clearCompleted,
} = todosSlice.actions;

export default todosSlice.reducer;