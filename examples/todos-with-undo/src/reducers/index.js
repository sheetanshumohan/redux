import { combineReducers } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todosSlice';
import visibilityFilterReducer from '../features/visibilityFilter/visibilityFilterSlice';

const rootReducer = combineReducers({
  todos: todosReducer,
  visibilityFilter: visibilityFilterReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;