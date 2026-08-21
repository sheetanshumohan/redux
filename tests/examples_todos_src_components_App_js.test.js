import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from './App';
import AddTodo from '../features/todos/AddTodo';
import VisibleTodoList from '../features/todos/VisibleTodoList';
import Footer from './Footer';

jest.mock('../features/todos/AddTodo');
jest.mock('../features/todos/VisibleTodoList');
jest.mock('./Footer');

describe('App Component', () => {
  beforeEach(() => {
    AddTodo.mockImplementation(() => <div>AddTodo Component</div>);
    VisibleTodoList.mockImplementation(() => <div>VisibleTodoList Component</div>);
    Footer.mockImplementation(() => <div>Footer Component</div>);
  });

  it('renders AddTodo component', () => {
    const { getByText } = render(<App />);
    expect(getByText('AddTodo Component')).toBeInTheDocument();
  });

  it('renders VisibleTodoList component', () => {
    const { getByText } = render(<App />);
    expect(getByText('VisibleTodoList Component')).toBeInTheDocument();
  });

  it('renders Footer component', () => {
    const { getByText } = render(<App />);
    expect(getByText('Footer Component')).toBeInTheDocument();
  });
});