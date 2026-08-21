import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Picker from './Picker';

describe('Picker Component', () => {
  const mockOnChange = jest.fn();
  const options = ['Option 1', 'Option 2', 'Option 3'];

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with given props', () => {
    const { getByText, getByDisplayValue } = render(
      <Picker value="Option 1" onChange={mockOnChange} options={options} />
    );

    expect(getByText('Option 1')).toBeInTheDocument();
    expect(getByDisplayValue('Option 1')).toBeInTheDocument();
  });

  it('calls onChange with the correct value when an option is selected', () => {
    const { getByDisplayValue } = render(
      <Picker value="Option 1" onChange={mockOnChange} options={options} />
    );

    fireEvent.change(getByDisplayValue('Option 1'), { target: { value: 'Option 2' } });

    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(mockOnChange).toHaveBeenCalledWith('Option 2');
  });

  it('renders all options provided', () => {
    const { getByText } = render(
      <Picker value="Option 1" onChange={mockOnChange} options={options} />
    );

    options.forEach(option => {
      expect(getByText(option)).toBeInTheDocument();
    });
  });

  it('handles empty options array', () => {
    const { queryByRole } = render(
      <Picker value="Option 1" onChange={mockOnChange} options={[]} />
    );

    expect(queryByRole('option')).not.toBeInTheDocument();
  });
});