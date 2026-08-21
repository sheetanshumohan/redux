import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Todo from './Todo';

describe('Todo Component', () => {
  it('renders the todo text', () => {
    render(<Todo onClick={() => {}} completed={false} text="Test Todo" />);
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
  });

  it('applies line-through style when completed', () => {
    render(<Todo onClick={() => {}} completed={true} text="Completed Todo" />);
    expect(screen.getByText('Completed Todo')).toHaveStyle('text-decoration: line-through');
  });

  it('does not apply line-through style when not completed', () => {
    render(<Todo onClick={() => {}} completed={false} text="Incomplete Todo" />);
    expect(screen.getByText('Incomplete Todo')).toHaveStyle('text-decoration: none');
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Todo onClick={handleClick} completed={false} text="Clickable Todo" />);
    fireEvent.click(screen.getByText('Clickable Todo'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});