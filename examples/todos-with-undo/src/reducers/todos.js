import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import undoable from 'redux-undo';
import { Todo } from './types';

interface TodosState {
  todos: Todo[];
}

const initialState: TodosState = {
  todos: [],
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action: PayloadAction<{ id: number; text: string }>) => {
        state.todos.push({
          id: action.payload.id,
          text: action.payload.text,
          completed: false,
        });
      },
      prepare: (id: number, text: string) => ({
        payload: { id, text },
      }),
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

const undoableTodos = undoable(todosSlice.reducer);

export const { addTodo, toggleTodo } = todosSlice.actions;
export default undoableTodos;