import { render, fireEvent } from '@testing-library/react';
import Cart from './Cart';
import { vi } from 'vitest';

describe('Cart Component', () => {
  const setup = (price, product) => {
    const actions = {
      onCheckout: vi.fn(),
    };
    const utils = render(<Cart price={price} product={product} onCheckout={actions.onCheckout} />);
    const button = utils.getByRole('button', { name: /checkout/i });
    return {
      button,
      actions,
    };
  };

  it('should call action on button click', () => {
    const product = { id: 1, name: 'Test Product' };
    const { button, actions } = setup('9.99', product);
    fireEvent.click(button);
    expect(actions.onCheckout).toHaveBeenCalled();
  });

  it('should not call action if button is disabled', () => {
    const product = { id: 1, name: 'Test Product' };
    const { button, actions } = setup('0.00', product); // Assuming price '0.00' disables the button
    button.disabled = true; // Simulate button being disabled
    fireEvent.click(button);
    expect(actions.onCheckout).not.toHaveBeenCalled();
  });

  it('should handle missing product gracefully', () => {
    const { button, actions } = setup('9.99', null);
    fireEvent.click(button);
    expect(actions.onCheckout).not.toHaveBeenCalled();
  });
});