import { render } from '@testing-library/react';
import Product, { ProductProps } from './Product';

describe('Product Component', () => {
  const defaultProps: ProductProps = {
    price: 100,
    quantity: 2,
    title: 'Sample Product'
  };

  it('renders without crashing', () => {
    const { getByText } = render(<Product {...defaultProps} />);
    expect(getByText('Sample Product')).toBeInTheDocument();
  });

  it('displays the correct price', () => {
    const { getByText } = render(<Product {...defaultProps} />);
    expect(getByText('$100')).toBeInTheDocument();
  });

  it('displays the correct quantity', () => {
    const { getByText } = render(<Product {...defaultProps} />);
    expect(getByText('Quantity: 2')).toBeInTheDocument();
  });

  it('handles missing quantity gracefully', () => {
    const { getByText } = render(<Product {...defaultProps} quantity={undefined} />);
    expect(getByText('Quantity: 0')).toBeInTheDocument();
  });

  it('displays the correct title', () => {
    const { getByText } = render(<Product {...defaultProps} />);
    expect(getByText('Sample Product')).toBeInTheDocument();
  });
});