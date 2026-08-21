import React from 'react';
import { render } from '@testing-library/react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { toggleTodo } from '../todos/todosSlice';
import TodoList from '../components/TodoList';
import { VisibilityFilters } from '../visibilityFilter/visibilityFilterSlice';
import VisibleTodoList from './VisibleTodoList';

jest.mock('../../app/hooks');
jest.mock('../todos/todosSlice');
jest.mock('../components/TodoList');

describe('VisibleTodoList', () => {
  const mockDispatch = jest.fn();
  const mockToggleTodo = jest.fn();

  beforeEach(() => {
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (toggleTodo as jest.Mock).mockReturnValue(mockToggleTodo);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders all todos when filter is SHOW_ALL', () => {
    const todos = [
      { id: 1, text: 'Todo 1', completed: false },
      { id: 2, text: 'Todo 2', completed: true },
    ];
    (useAppSelector as jest.Mock).mockReturnValue(todos);

    render(<VisibleTodoList />);

    expect(TodoList).toHaveBeenCalledWith(
      { todos, toggleTodo: expect.any(Function) },
      {}
    );
  });

  it('renders only completed todos when filter is SHOW_COMPLETED', () => {
    const todos = [
      { id: 1, text: 'Todo 1', completed: false },
      { id: 2, text: 'Todo 2', completed: true },
    ];
    (useAppSelector as jest.Mock).mockReturnValue([todos[1]]);

    render(<VisibleTodoList />);

    expect(TodoList).toHaveBeenCalledWith(
      { todos: [todos[1]], toggleTodo: expect.any(Function) },
      {}
    );
  });

  it('renders only active todos when filter is SHOW_ACTIVE', () => {
    const todos = [
      { id: 1, text: 'Todo 1', completed: false },
      { id: 2, text: 'Todo 2', completed: true },
    ];
    (useAppSelector as jest.Mock).mockReturnValue([todos[0]]);

    render(<VisibleTodoList />);

    expect(TodoList).toHaveBeenCalledWith(
      { todos: [todos