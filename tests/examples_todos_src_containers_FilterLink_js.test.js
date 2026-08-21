import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setVisibilityFilter } from '../visibilityFilter/visibilityFilterSlice';
import FilterLink from './FilterLink';
import Link from '../components/Link';

jest.mock('../../app/hooks');
jest.mock('../visibilityFilter/visibilityFilterSlice');
jest.mock('../components/Link', () => jest.fn(() => <div>Mocked Link</div>));

describe('FilterLink', () => {
  const mockDispatch = jest.fn();
  const mockUseAppSelector = useAppSelector as jest.Mock;
  const mockUseAppDispatch = useAppDispatch as jest.Mock;

  beforeEach(() => {
    mockUseAppDispatch.mockReturnValue(mockDispatch);
    mockUseAppSelector.mockClear();
    mockDispatch.mockClear();
  });

  it('renders Link component with active prop set to true when filter matches', () => {
    mockUseAppSelector.mockReturnValue(true);

    render(<FilterLink filter="SHOW_ALL" />);

    expect(Link).toHaveBeenCalledWith(
      expect.objectContaining({ active: true }),
      expect.anything()
    );
  });

  it('renders Link component with active prop set to false when filter does not match', () => {
    mockUseAppSelector.mockReturnValue(false);

    render(<FilterLink filter="SHOW_COMPLETED" />);

    expect(Link).toHaveBeenCalledWith(
      expect.objectContaining({ active: false }),
      expect.anything()
    );
  });

  it('dispatches setVisibilityFilter action with the correct filter when clicked', () => {
    mockUseAppSelector.mockReturnValue(false);

    render(<FilterLink filter="SHOW_ACTIVE" />);
    fireEvent.click(screen.getByText('Mocked Link'));

    expect(mockDispatch).toHaveBeenCalledWith(setVisibilityFilter('SHOW_ACTIVE'));
  });
});