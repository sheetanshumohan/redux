import React from 'react';
import { render } from '@testing-library/react';
import { useAppSelector } from '../../app/hooks';
import Footer from './Footer';
import FilterLink from '../containers/FilterLink';

jest.mock('../../app/hooks', () => ({
  useAppSelector: jest.fn(),
}));

jest.mock('../containers/FilterLink', () => {
  return ({ filter, children }) => <div data-testid={filter}>{children}</div>;
});

describe('Footer Component', () => {
  it('renders all filter links', () => {
    useAppSelector.mockReturnValue({
      SHOW_ALL: 'SHOW_ALL',
      SHOW_ACTIVE: 'SHOW_ACTIVE',
      SHOW_COMPLETED: 'SHOW_COMPLETED',
    });

    const { getByText, getByTestId } = render(<Footer />);

    expect(getByText('Show:')).toBeInTheDocument();
    expect(getByTestId('SHOW_ALL')).toHaveTextContent('All');
    expect(getByTestId('SHOW_ACTIVE')).toHaveTextContent('Active');
    expect(getByTestId('SHOW_COMPLETED')).toHaveTextContent('Completed');
  });

  it('handles missing visibility filters gracefully', () => {
    useAppSelector.mockReturnValue({});

    const { queryByTestId } = render(<Footer />);

    expect(queryByTestId('SHOW_ALL')).toBeNull();
    expect(queryByTestId('SHOW_ACTIVE')).toBeNull();
    expect(queryByTestId('SHOW_COMPLETED')).toBeNull();
  });
});