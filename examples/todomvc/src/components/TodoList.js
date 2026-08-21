import React from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import TodoItem from './TodoItem';
import { selectFilteredTodos } from '../todos/todosSlice';
import { toggleTodo, deleteTodo } from '../todos/todosSlice';

const TodoList: React.FC = () => {
  const dispatch = useAppDispatch();
  const filteredTodos = useAppSelector(selectFilteredTodos);

  const handleToggleTodo = (id: number) => {
    dispatch(toggleTodo(id));
  };

  const handleDeleteTodo = (id: number) => {
    dispatch(deleteTodo(id));
  };

  return (
    <ul className="todo-list">
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => handleToggleTodo(todo.id)}
          onDelete={() => handleDeleteTodo(todo.id)}
        />
      ))}
    </ul>
  );
};

export default TodoList;