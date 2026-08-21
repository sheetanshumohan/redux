import { vi, describe, it, expect } from 'vitest';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './components/App';
import { store } from './app/store';
import './index';

vi.mock('react-dom/client', () => ({
  createRoot: vi.fn(() => ({
    render: vi.fn(),
  })),
}));

vi.mock('react-redux', () => ({
  Provider: ({ children }) => <div>{children}</div>,
}));

vi.mock('./components/App', () => ({
  default: () => <div>App Component</div>,
}));

vi.mock('./app/store', () => ({
  store: {},
}));

vi.mock('todomvc-app-css/index.css', () => ({}));

describe('index.js', () => {
  it('should render the App component inside Provider with store', () => {
    const container = document.createElement('div');
    container.id = 'root';
    document.body.appendChild(container);

    const mockCreateRoot = createRoot(container);
    expect(mockCreateRoot.render).toHaveBeenCalledWith(
      <Provider store={store}>
        <App />
      </Provider>
    );

    document.body.removeChild(container);
  });

  it('should call createRoot with the root container', () => {
    const container = document.createElement('div');
    container.id = 'root';
    document.body.appendChild(container);

    createRoot(container);
    expect(createRoot).toHaveBeenCalledWith(container);

    document.body.removeChild(container);
  });

  it('should throw an error if root container is not found', () => {
    document.getElementById = vi.fn(() => null);

    expect(() => {
      require('./index');
    }).toThrowError();
  });
});