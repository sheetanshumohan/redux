import React from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { toggleTodo } from '../todos/todosSlice';
import TodoList from '../components/TodoList';
import { VisibilityFilters } from '../visibilityFilter/visibilityFilterSlice';

const getVisibleTodos = (todos: Todo[], filter: VisibilityFilters) => {
  switch (filter) {
    case VisibilityFilters.SHOW_ALL:
      return todos;
    case VisibilityFilters.SHOW_COMPLETED:
      return todos.filter(t => t.completed);
    case VisibilityFilters.SHOW_ACTIVE:
      return todos.filter(t => !t.completed);
    default:
      throw new Error('Unknown filter: ' + filter);
  }
};

const VisibleTodoList: React.FC = () => {
  const todos = useAppSelector(state => getVisibleTodos(state.todos, state.visibilityFilter));
  const dispatch = useAppDispatch();

  const handleToggleTodo = (id: number) => {
    dispatch(toggleTodo(id));
  };

  return <TodoList todos={todos} toggleTodo={handleToggleTodo} />;
};

export default VisibleTodoList;