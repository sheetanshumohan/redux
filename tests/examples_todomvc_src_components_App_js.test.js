import React from 'react';
import { render } from '@testing-library/react';
import App from './App';
import Header from '../features/todo/Header';
import MainSection from '../features/todo/MainSection';

jest.mock('../features/todo/Header', () => () => <div>Mocked Header</div>);
jest.mock('../features/todo/MainSection', () => () => <div>Mocked MainSection</div>);

describe('App Component', () => {
  it('should render without crashing', () => {
    const { container } = render(<App />);
    expect(container).toBeTruthy();
  });

  it('should render Header component', () => {
    const { getByText } = render(<App />);
    expect(getByText('Mocked Header')).toBeInTheDocument();
  });

  it('should render MainSection component', () => {
    const { getByText } = render(<App />);
    expect(getByText('Mocked MainSection')).toBeInTheDocument();
  });
});