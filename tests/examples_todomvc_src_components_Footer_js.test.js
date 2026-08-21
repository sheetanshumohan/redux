import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import Footer from './Footer';
import { clearCompleted } from '../todos/todosSlice';
import { SHOW_ALL, SHOW_COMPLETED, SHOW_ACTIVE } from '../todos/todoFilters';

jest.mock('../../app/hooks');
jest.mock('../todos/todosSlice');

describe('Footer Component', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    useAppDispatch.mockReturnValue(mockDispatch);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders the correct active item count', () => {
    useAppSelector.mockImplementation(selector => {
      if (selector === selectActiveCount) return 3;
      if (selector === selectCompletedCount) return 2;
    });

    render(<Footer />);

    expect(screen.getByText('3 items left')).toBeInTheDocument();
  });

  it('renders "item" when there is one active item', () => {
    useAppSelector.mockImplementation(selector => {
      if (selector === selectActiveCount) return 1;
      if (selector === selectCompletedCount) return 0;
    });

    render(<Footer />);

    expect(screen.getByText('1 item left')).toBeInTheDocument();
  });

  it('renders "No items left" when there are no active items', () => {
    useAppSelector.mockImplementation(selector => {
      if (selector === selectActiveCount) return 0;
      if (selector === selectCompletedCount) return 0;
    });

    render(<Footer />);

    expect(screen.getByText('No items left')).toBeInTheDocument();
  });

  it('renders filter links', () => {
    useAppSelector.mockImplementation(selector => {
      if (selector === selectActiveCount) return 0;
      if (selector === selectCompletedCount) return 0;
    });

    render(<Footer />);

    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });

  it('renders "Clear completed" button when there are completed items', () => {
    useAppSelector.mockImplementation(selector => {
      if (selector === selectActiveCount) return 0;
      if