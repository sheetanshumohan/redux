import React from 'react'
import { render, screen } from '@testing-library/react'
import { renderWithProviders } from './utils/test-utils'
import App from './App'

jest.mock('./utils/test-utils', () => ({
  renderWithProviders: jest.fn()
}))

describe('App Component', () => {
  beforeEach(() => {
    renderWithProviders.mockImplementation((component) => render(component))
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test('renders learn react link', () => {
    renderWithProviders(<App />)
    expect(screen.getByText(/learn/i)).toBeInTheDocument()
  })

  test('calls renderWithProviders with App component', () => {
    renderWithProviders(<App />)
    expect(renderWithProviders).toHaveBeenCalledWith(<App />)
  })

  test('throws error if renderWithProviders fails', () => {
    renderWithProviders.mockImplementation(() => {
      throw new Error('Render failed')
    })
    expect(() => renderWithProviders(<App />)).toThrow('Render failed')
  })
})