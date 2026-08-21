import React from 'react';
import TodoTextInput from './TodoTextInput';
import { useAppDispatch } from '../app/hooks';
import { addTodo } from '../features/todos/todosSlice';

const Header: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleSave = (text: string) => {
    if (text.length !== 0) {
      dispatch(addTodo(text));
    }
  };

  return (
    <header className="header">
      <h1>todos</h1>
      <TodoTextInput
        newTodo
        onSave={handleSave}
        placeholder="What needs to be done?"
      />
    </header>
  );
};

export default Header;