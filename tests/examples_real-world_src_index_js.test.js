import { render } from '@testing-library/react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import { store } from './app/store';

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(() => ({
    render: jest.fn(),
  })),
}));

jest.mock('./App', () => jest.fn(() => <div>Mocked App</div>));
jest.mock('./app/store', () => ({
  store: {},
}));

describe('index.js', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'root';
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
    jest.clearAllMocks();
  });

  it('should render the App component inside Provider and Router', () => {
    require('./index');

    expect(createRoot).toHaveBeenCalledWith(container);
    const mockRoot = createRoot(container);
    expect(mockRoot.render).toHaveBeenCalledWith(
      <Provider store={store}>
        <Router>
          <App />
        </Router>
      </Provider>
    );
  });

  it('should throw error if root container is not found', () => {
    document.body.removeChild(container);

    expect(() => require('./index')).toThrow();
  });
});