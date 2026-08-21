import React, { useState } from 'react';
import classnames from 'classnames';
import TodoTextInput from './TodoTextInput';
import { useAppDispatch } from '../app/hooks';
import { editTodo, deleteTodo, completeTodo } from '../features/todos/todosSlice';

interface TodoItemProps {
  todo: {
    id: string;
    text: string;
    completed: boolean;
  };
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const [editing, setEditing] = useState(false);
  const dispatch = useAppDispatch();

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleSave = (id: string, text: string) => {
    if (text.length === 0) {
      dispatch(deleteTodo(id));
    } else {
      dispatch(editTodo({ id, text }));
    }
    setEditing(false);
  };

  let element;
  if (editing) {
    element = (
      <TodoTextInput
        text={todo.text}
        editing={editing}
        onSave={(text) => handleSave(todo.id, text)}
      />
    );
  } else {
    element = (
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(completeTodo(todo.id))}
        />
        <label onDoubleClick={handleDoubleClick}>{todo.text}</label>
        <button className="destroy" onClick={() => dispatch(deleteTodo(todo.id))} />
      </div>
    );
  }

  return (
    <li
      className={classnames({
        completed: todo.completed,
        editing: editing,
      })}
    >
      {element}
    </li>
  );
};

export default TodoItem;