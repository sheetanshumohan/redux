import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import TodoItem from './TodoItem';
import TodoTextInput from './TodoTextInput';

jest.mock('./TodoTextInput', () => (props) => (
  <input
    type="text"
    value={props.text || ''}
    onChange={(e) => props.onSave(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === 'Enter') {
        props.onSave(e.target.value);
      }
    }}
  />
));

const setup = (editing = false) => {
  const props = {
    todo: {
      id: 0,
      text: 'Use Redux',
      completed: false,
    },
    editTodo: jest.fn(),
    deleteTodo: jest.fn(),
    completeTodo: jest.fn(),
  };

  const utils = render(<TodoItem {...props} />);
  const todoItem = utils.getByRole('listitem');

  if (editing) {
    const label = utils.getByText('Use Redux');
    fireEvent.doubleClick(label);
  }

  return {
    ...utils,
    props,
    todoItem,
  };
};

describe('components', () => {
  describe('TodoItem', () => {
    it('initial render', () => {
      const { todoItem } = setup();

      expect(todoItem).toHaveClass('');

      const div = todoItem.querySelector('.view');

      expect(div).toBeInTheDocument();

      const input = div.querySelector('input[type="checkbox"]');
      const label = div.querySelector('label');
      const button = div.querySelector('button.destroy');

      expect(input).toBeInTheDocument();
      expect(input).not.toBeChecked();

      expect(label).toBeInTheDocument();
      expect(label).toHaveTextContent('Use Redux');

      expect(button).toBeInTheDocument();
    });

    it('input onChange should call completeTodo', () => {
      const { todoItem, props } = setup();
      const input = todoItem.querySelector('input[type="checkbox"]');
      fireEvent.click(input);
      expect(props.completeTodo).toBeCalledWith(0);
    });

    it('button onClick should call deleteTodo', () => {
      const { todoItem, props } = setup();
      const button = todoItem.querySelector('button.destroy');
      fireEvent.click(button);
      expect(props.deleteTodo).toBeCalledWith(0);
    });

    it('label onDoubleClick should put component in edit state', () => {
      const { todoItem } = setup();
      const label = todoItem.querySelector('label');
      fireEvent.doubleClick(label);
      expect(todoItem).toHaveClass('editing');
    });

    it('edit state render', () => {
      const { todoItem } = setup(true);

      expect(todoItem).toHaveClass('editing');

      const input = todoItem.querySelector('input[type="text"]');
      expect(input).toBeInTheDocument();
      expect(input).toHaveValue('Use Redux');
    });

    it('TodoTextInput onSave should call editTodo', () => {
      const { getByRole, props } = setup(true);
      const input = getByRole('textbox');
      fireEvent.change(input, { target: { value: 'Use Redux' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
      expect(props.editTodo).toBeCalledWith(0, 'Use Redux');
    });

    it('TodoTextInput onSave should call deleteTodo if text is empty', () => {
      const { getByRole, props } = setup(true);
      const input = getByRole('textbox');
      fireEvent.change(input, { target: { value: '' } });
      fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
      expect(props.deleteTodo).toBeCalledWith(0);
    });

    it('TodoTextInput onSave should exit component from edit state', () => {
      const { todoItem, getByRole } = setup(true);
      const input = getByRole('textbox');
      fireEvent.change(input, { target: { value: 'Use Redux' } });
      fire