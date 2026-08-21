import { render, screen } from '@testing-library/react';
import App from './App';
import { Counter } from './features/counter/Counter';

jest.mock('./features/counter/Counter', () => ({
  Counter: jest.fn(() => <div>Mocked Counter</div>),
}));

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the app logo', () => {
    render(<App />);
    const logo = screen.getByAltText(/logo/i);
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', `${process.env.PUBLIC_URL ?? ''}/logo.svg`);
  });

  it('renders the Counter component', () => {
    render(<App />);
    expect(Counter).toHaveBeenCalled();
    const counterElement = screen.getByText(/Mocked Counter/i);
    expect(counterElement).toBeInTheDocument();
  });

  it('renders the edit instruction text', () => {
    render(<App />);
    const editText = screen.getByText(/Edit src\/App.js and save to reload./i);
    expect(editText).toBeInTheDocument();
  });

  it('renders the learn links', () => {
    render(<App />);
    const reactLink = screen.getByText(/React/i);
    expect(reactLink).toBeInTheDocument();
    expect(reactLink).toHaveAttribute('href', 'https://reactjs.org/');

    const reduxLink = screen.getByText(/Redux/i);
    expect(reduxLink).toBeInTheDocument();
    expect(reduxLink).toHaveAttribute('href', 'https://redux.js.org/');

    const reduxToolkitLink = screen.getByText(/Redux Toolkit/i);
    expect(reduxToolkitLink).toBeInTheDocument();
    expect(reduxToolkitLink).toHaveAttribute('href', 'https://redux-toolkit.js.org/');

    const reactReduxLink = screen.getByText(/React Redux/i);
    expect(reactReduxLink).toBeInTheDocument();
    expect(reactReduxLink).toHaveAttribute('href', 'https://react-redux.js.org/');
  });
});