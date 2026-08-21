import { describe, it, vi } from 'vitest';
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
  Provider: ({ children }) => children,
}));

vi.mock('./components/App', () => ({
  default: () => 'App Component',
}));

vi.mock('./app/store', () => ({
  store: {},
}));

describe('index.js', () => {
  it('should render the App component inside Provider with store', () => {
    const container = document.createElement('div');
    container.id = 'root';
    document.body.appendChild(container);

    require('./index');

    expect(createRoot).toHaveBeenCalledWith(container);
    const rootInstance = createRoot(container);
    expect(rootInstance.render).toHaveBeenCalledWith(
      <Provider store={store}>
        <App />
      </Provider>
    );
  });

  it('should throw error if root container is not found', () => {
    document.body.innerHTML = ''; // Ensure no root element exists

    expect(() => require('./index')).toThrow();
  });
});