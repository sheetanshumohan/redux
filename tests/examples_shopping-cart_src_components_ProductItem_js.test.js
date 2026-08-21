import { render } from '@testing-library/react'
import ProductItem, { ProductType } from './ProductItem'
import Product from './Product'
import { vi } from 'vitest'

vi.mock('./Product', () => ({
  __esModule: true,
  default: vi.fn(() => <div>Mocked Product Component</div>)
}))

describe('ProductItem Component', () => {
  const mockProduct: ProductType = {
    id: 1,
    title: 'Test Product',
    price: 100,
    inventory: 10
  }

  it('should render Product component with correct props', () => {
    render(<ProductItem product={mockProduct} />)
    expect(Product).toHaveBeenCalledWith({ product: mockProduct }, {})
  })

  it('should handle missing product prop gracefully', () => {
    const { container } = render(<ProductItem product={null} />)
    expect(container.textContent).toContain('Mocked Product Component')
  })

  it('should render without crashing when product has no inventory', () => {
    const productWithoutInventory = { ...mockProduct, inventory: 0 }
    render(<ProductItem product={productWithoutInventory} />)
    expect(Product).toHaveBeenCalledWith({ product: productWithoutInventory }, {})
  })
})