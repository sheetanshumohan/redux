import React from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { toggleTodo } from '../todos/todosSlice';
import Todo from './Todo';

const TodoList: React.FC = () => {
  const todos = useAppSelector((state) => state.todos);
  const dispatch = useAppDispatch();

  return (
    <ul>
      {todos.map((todo) => (
        <Todo key={todo.id} {...todo} onClick={() => dispatch(toggleTodo(todo.id))} />
      ))}
    </ul>
  );
};

export default TodoList;