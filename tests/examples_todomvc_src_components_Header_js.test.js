import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useAppDispatch } from '../app/hooks';
import { addTodo } from '../features/todos/todosSlice';
import Header from './Header';
import TodoTextInput from './TodoTextInput';

jest.mock('../app/hooks', () => ({
  useAppDispatch: jest.fn(),
}));

jest.mock('../features/todos/todosSlice', () => ({
  addTodo: jest.fn(),
}));

jest.mock('./TodoTextInput', () => jest.fn(({ onSave }) => (
  <input
    data-testid="todo-input"
    onChange={(e) => onSave(e.target.value)}
  />
)));

describe('Header Component', () => {
  let dispatchMock;

  beforeEach(() => {
    dispatchMock = jest.fn();
    (useAppDispatch as jest.Mock).mockReturnValue(dispatchMock);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders the header with title and input', () => {
    render(<Header />);
    expect(screen.getByText('todos')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument();
  });

  it('dispatches addTodo action with non-empty input', () => {
    render(<Header />);
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'New Todo' } });
    expect(dispatchMock).toHaveBeenCalledWith(addTodo('New Todo'));
  });

  it('does not dispatch addTodo action with empty input', () => {
    render(<Header />);
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: '' } });
    expect(dispatchMock).not.toHaveBeenCalled();
  });
});