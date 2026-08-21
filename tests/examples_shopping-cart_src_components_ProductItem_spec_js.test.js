import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Product from './Product'; // Assuming Product is the component to be tested

describe('Product Component', () => {
  const productMock = {
    id: 1,
    name: 'Test Product',
    price: 100,
    description: 'This is a test product',
  };

  it('should render product details correctly', () => {
    render(<Product product={productMock} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.getByText('This is a test product')).toBeInTheDocument();
  });

  it('should call add to cart function when button is clicked', async () => {
    const addToCartMock = jest.fn();
    render(<Product product={productMock} addToCart={addToCartMock} />);
    
    const button = screen.getByRole('button', { name: /add to cart/i });
    await userEvent.click(button);
    
    expect(addToCartMock).toHaveBeenCalledWith(productMock.id);
    expect(addToCartMock).toHaveBeenCalledTimes(1);
  });

  it('should display an error message if product data is missing', () => {
    render(<Product />);
    
    expect(screen.getByText('Product data is unavailable')).toBeInTheDocument();
  });
});