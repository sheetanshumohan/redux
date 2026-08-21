import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from './Counter';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import {
  decrement,
  increment,
  incrementByAmount,
  incrementAsync,
  incrementIfOdd,
  selectCount
} from './counterSlice';

jest.mock('../../app/hooks');
jest.mock('./counterSlice');

describe('Counter Component', () => {
  let mockDispatch;

  beforeEach(() => {
    mockDispatch = jest.fn();
    useAppDispatch.mockReturnValue(mockDispatch);
    useAppSelector.mockImplementation(selector => {
      if (selector === selectCount) return 0;
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders counter with initial value', () => {
    render(<Counter />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  test('increments counter when increment button is clicked', () => {
    render(<Counter />);
    fireEvent.click(screen.getByLabelText('Increment value'));
    expect(mockDispatch).toHaveBeenCalledWith(increment());
  });

  test('decrements counter when decrement button is clicked', () => {
    render(<Counter />);
    fireEvent.click(screen.getByLabelText('Decrement value'));
    expect(mockDispatch).toHaveBeenCalledWith(decrement());
  });

  test('sets increment amount from input', () => {
    render(<Counter />);
    const input = screen.getByLabelText('Set increment amount');
    fireEvent.change(input, { target: { value: '5' } });
    expect(input.value).toBe('5');
  });

  test('dispatches incrementByAmount with correct value', () => {
    render(<Counter />);
    const input = screen.getByLabelText('Set increment amount');
    fireEvent.change(input, { target: { value: '5' } });
    fireEvent.click(screen.getByText('Add Amount'));
    expect(mockDispatch).toHaveBeenCalledWith(incrementByAmount(5));
  });

  test('dispatches incrementAsync with correct value', () => {
    render(<Counter />);
    const input = screen.getByLabelText('Set increment amount');
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(screen.getByText('Add Async'));
    expect(mockDispatch).toHaveBeenCalledWith(incrementAsync(3));
  });

  test('dispatches incrementIfOdd with correct value', () => {
    render(<Counter />);
    const input = screen.getBy