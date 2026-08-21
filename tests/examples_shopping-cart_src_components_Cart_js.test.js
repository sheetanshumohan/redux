import { render, screen } from '@testing-library/react';
import Cart from './Cart';

jest.mock('./Product', () => ({ id, name, quantity }) => (
  <div data-testid="product">
    <span>{name}</span>
    <span>{quantity}</span>
  </div>
));

describe('Cart Component', () => {
  it('renders products when products are present', () => {
    const products = [
      { id: 1, name: 'Product 1', quantity: 2 },
      { id: 2, name: 'Product 2', quantity: 3 },
    ];

    render(<Cart products={products} />);

    const productElements = screen.getAllByTestId('product');
    expect(productElements).toHaveLength(2);
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders message when no products are present', () => {
    render(<Cart products={[]} />);

    expect(screen.getByText('Please add some products to cart.')).toBeInTheDocument();
  });

  it('renders message when products is undefined', () => {
    render(<Cart products={undefined} />);

    expect(screen.getByText('Please add some products to cart.')).toBeInTheDocument();
  });
});