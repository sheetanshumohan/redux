import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import TodoItem from './TodoItem';
import { useAppDispatch } from '../app/hooks';
import { editTodo, deleteTodo, completeTodo } from '../features/todos/todosSlice';

jest.mock('../app/hooks', () => ({
  useAppDispatch: jest.fn(),
}));

jest.mock('../features/todos/todosSlice', () => ({
  editTodo: jest.fn(),
  deleteTodo: jest.fn(),
  completeTodo: jest.fn(),
}));

jest.mock('./TodoTextInput', () => ({ text, editing, onSave }) => (
  <input
    data-testid="todo-text-input"
    defaultValue={text}
    onBlur={(e) => onSave(e.target.value)}
  />
));

describe('TodoItem Component', () => {
  let dispatchMock;

  beforeEach(() => {
    dispatchMock = jest.fn();
    useAppDispatch.mockReturnValue(dispatchMock);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with todo data', () => {
    const todo = { id: '1', text: 'Test Todo', completed: false };
    const { getByText, getByLabelText } = render(<TodoItem todo={todo} />);

    expect(getByText('Test Todo')).toBeInTheDocument();
    expect(getByLabelText('Test Todo')).not.toBeChecked();
  });

  it('dispatches completeTodo action on checkbox change', () => {
    const todo = { id: '1', text: 'Test Todo', completed: false };
    const { getByLabelText } = render(<TodoItem todo={todo} />);

    fireEvent.click(getByLabelText('Test Todo'));
    expect(dispatchMock).toHaveBeenCalledWith(completeTodo(todo.id));
  });

  it('dispatches deleteTodo action on delete button click', () => {
    const todo = { id: '1', text: 'Test Todo', completed: false };
    const { getByRole } = render(<TodoItem todo={todo} />);

    fireEvent.click(getByRole('button'));
    expect(dispatchMock).toHaveBeenCalledWith(deleteTodo(todo.id));
  });

  it('enters editing mode on double click', () => {
    const todo = { id: '1', text: 'Test Todo', completed: false };
    const { getByText, getByTestId } = render(<TodoItem todo={todo} />);

    fireEvent.doubleClick(get