import React from 'react'
import { render, screen } from '@testing-library/react'
import { renderWithProviders } from './utils/test-utils'
import App from './App'

test('renders learn react link', () => {
  renderWithProviders(<App />)

  expect(screen.getByText(/learn/i)).toBeInTheDocument()
})