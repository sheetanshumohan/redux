import { render, screen, fireEvent } from '@testing-library/react';
import Link from './Link';

describe('Link Component', () => {
  it('renders children inside a span when active', () => {
    render(<Link active={true} onClick={jest.fn()}>Active Link</Link>);
    const spanElement = screen.getByText('Active Link');
    expect(spanElement.tagName).toBe('SPAN');
  });

  it('renders children inside an anchor when not active', () => {
    render(<Link active={false} onClick={jest.fn()}>Inactive Link</Link>);
    const anchorElement = screen.getByText('Inactive Link');
    expect(anchorElement.tagName).toBe('A');
  });

  it('calls onClick handler when anchor is clicked', () => {
    const handleClick = jest.fn();
    render(<Link active={false} onClick={handleClick}>Clickable Link</Link>);
    const anchorElement = screen.getByText('Clickable Link');
    fireEvent.click(anchorElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('prevents default action when anchor is clicked', () => {
    const handleClick = jest.fn();
    render(<Link active={false} onClick={handleClick}>Prevent Default Link</Link>);
    const anchorElement = screen.getByText('Prevent Default Link');
    const preventDefault = jest.fn();
    fireEvent.click(anchorElement, { preventDefault });
    expect(preventDefault).toHaveBeenCalled();
  });
});