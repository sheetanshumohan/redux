import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { toggleTodo } from '../todos/todosSlice';
import TodoList from './TodoList';
import Todo from './Todo';

jest.mock('../../app/hooks');
jest.mock('../todos/todosSlice');
jest.mock('./Todo', () => jest.fn(() => <li>Mocked Todo</li>));

describe('TodoList Component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    useAppSelector.mockImplementation((selector) => selector({
      todos: [
        { id: 1, text: 'Test Todo 1', completed: false },
        { id: 2, text: 'Test Todo 2', completed: true },
      ],
    }));
    useAppDispatch.mockReturnValue(mockDispatch);
    toggleTodo.mockImplementation((id) => ({ type: 'todos/toggleTodo', payload: id }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders a list of todos', () => {
    render(<TodoList />);
    expect(screen.getAllByText('Mocked Todo')).toHaveLength(2);
  });

  it('dispatches toggleTodo action when a todo is clicked', () => {
    render(<TodoList />);
    const todoItems = screen.getAllByText('Mocked Todo');
    fireEvent.click(todoItems[0]);
    expect(mockDispatch).toHaveBeenCalledWith(toggleTodo(1));
  });

  it('does not dispatch toggleTodo action when no todos are present', () => {
    useAppSelector.mockImplementation((selector) => selector({ todos: [] }));
    render(<TodoList />);
    expect(screen.queryByText('Mocked Todo')).toBeNull();
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});