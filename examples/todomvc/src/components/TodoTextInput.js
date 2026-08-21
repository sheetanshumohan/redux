import React, { useState } from 'react';
import classnames from 'classnames';

interface TodoTextInputProps {
  onSave: (text: string) => void;
  text?: string;
  placeholder?: string;
  editing?: boolean;
  newTodo?: boolean;
}

const TodoTextInput: React.FC<TodoTextInputProps> = ({
  onSave,
  text = '',
  placeholder,
  editing = false,
  newTodo = false,
}) => {
  const [inputText, setInputText] = useState(text);

  const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const trimmedText = (e.target as HTMLInputElement).value.trim();
    if (e.which === 13) {
      onSave(trimmedText);
      if (newTodo) {
        setInputText('');
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (!newTodo) {
      onSave(e.target.value);
    }
  };

  return (
    <input
      className={classnames({
        edit: editing,
        'new-todo': newTodo,
      })}
      type="text"
      placeholder={placeholder}
      autoFocus={true}
      value={inputText}
      onBlur={handleBlur}
      onChange={handleChange}
      onKeyDown={handleSubmit}
    />
  );
};

export default TodoTextInput;