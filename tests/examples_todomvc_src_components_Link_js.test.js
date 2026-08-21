import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Link from './Link';

describe('Link Component', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <Link active={false} setFilter={() => {}}>
        Test Link
      </Link>
    );
    expect(getByText('Test Link')).toBeInTheDocument();
  });

  it('applies "selected" class when active', () => {
    const { getByText } = render(
      <Link active={true} setFilter={() => {}}>
        Active Link
      </Link>
    );
    expect(getByText('Active Link')).toHaveClass('selected');
  });

  it('does not apply "selected" class when not active', () => {
    const { getByText } = render(
      <Link active={false} setFilter={() => {}}>
        Inactive Link
      </Link>
    );
    expect(getByText('Inactive Link')).not.toHaveClass('selected');
  });

  it('calls setFilter on click', () => {
    const setFilterMock = jest.fn();
    const { getByText } = render(
      <Link active={false} setFilter={setFilterMock}>
        Clickable Link
      </Link>
    );
    fireEvent.click(getByText('Clickable Link'));
    expect(setFilterMock).toHaveBeenCalledTimes(1);
  });
});