import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import TodoTextInput from './TodoTextInput';

describe('TodoTextInput Component', () => {
  it('renders with default props', () => {
    const { getByPlaceholderText } = render(<TodoTextInput onSave={jest.fn()} />);
    const inputElement = getByPlaceholderText('');
    expect(inputElement).toBeInTheDocument();
  });

  it('renders with a placeholder', () => {
    const placeholderText = 'Enter your task';
    const { getByPlaceholderText } = render(<TodoTextInput onSave={jest.fn()} placeholder={placeholderText} />);
    const inputElement = getByPlaceholderText(placeholderText);
    expect(inputElement).toBeInTheDocument();
  });

  it('calls onSave on Enter key press', () => {
    const onSaveMock = jest.fn();
    const { getByPlaceholderText } = render(<TodoTextInput onSave={onSaveMock} newTodo />);
    const inputElement = getByPlaceholderText('');
    fireEvent.change(inputElement, { target: { value: 'New Task' } });
    fireEvent.keyDown(inputElement, { key: 'Enter', code: 'Enter', charCode: 13 });
    expect(onSaveMock).toHaveBeenCalledWith('New Task');
  });

  it('clears input text after saving a new todo', () => {
    const onSaveMock = jest.fn();
    const { getByPlaceholderText } = render(<TodoTextInput onSave={onSaveMock} newTodo />);
    const inputElement = getByPlaceholderText('');
    fireEvent.change(inputElement, { target: { value: 'New Task' } });
    fireEvent.keyDown(inputElement, { key: 'Enter', code: 'Enter', charCode: 13 });
    expect(inputElement).toHaveValue('');
  });

  it('does not clear input text after saving an existing todo', () => {
    const onSaveMock = jest.fn();
    const { getByPlaceholderText } = render(<TodoTextInput onSave={onSaveMock} />);
    const inputElement = getByPlaceholderText('');
    fireEvent.change(inputElement, { target: { value: 'Existing Task' } });