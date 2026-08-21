import React from 'react';
import { render } from '@testing-library/react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import TodoList from './TodoList';
import TodoItem from './TodoItem';
import { selectFilteredTodos } from '../todos/todosSlice';
import { toggleTodo, deleteTodo } from '../todos/todosSlice';
import '@testing-library/jest-dom';

jest.mock('../../app/hooks');
jest.mock('./TodoItem', () => jest.fn(() => <div>Mocked TodoItem</div>));
jest.mock('../todos/todosSlice', () => ({
  selectFilteredTodos: jest.fn(),
  toggleTodo: jest.fn(),
  deleteTodo: jest.fn(),
}));

describe('TodoList Component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    useAppDispatch.mockReturnValue(mockDispatch);
    useAppSelector.mockImplementation(callback => callback());
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders a list of TodoItems', () => {
    const mockTodos = [
      { id: 1, text: 'Test Todo 1', completed: false },
      { id: 2, text: 'Test Todo 2', completed: true },
    ];
    selectFilteredTodos.mockReturnValue(mockTodos);

    const { getAllByText } = render(<TodoList />);
    expect(getAllByText('Mocked TodoItem')).toHaveLength(mockTodos.length);
  });

  it('dispatches toggleTodo action when a todo is toggled', () => {
    const mockTodos = [{ id: 1, text: 'Test Todo 1', completed: false }];
    selectFilteredTodos.mockReturnValue(mockTodos);

    render(<TodoList />);
    const toggleHandler = TodoItem.mock.calls[0][0].onToggle;
    toggleHandler();

    expect(mockDispatch).toHaveBeenCalledWith(toggleTodo(mockTodos[0].id));
  });

  it('dispatches deleteTodo action when a todo is deleted', () => {
    const mockTodos = [{ id: 1, text: 'Test Todo 1', completed: false }];
    selectFilteredTodos.mockReturnValue(mockTodos);

    render(<TodoList />);
    const deleteHandler = TodoItem.mock.calls[0][0].onDelete;
    deleteHandler();

    expect(mockDispatch).toHaveBeenCalledWith(deleteTodo(mockTodos[0].id));
  });

  it('renders an empty