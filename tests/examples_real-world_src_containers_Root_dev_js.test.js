import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import Root from './Root.dev';
import App from './App';
import UserPage from './UserPage';
import RepoPage from './RepoPage';
import DevTools from './DevTools';
import { store } from '../app/store';

jest.mock('./App', () => () => <div>Mocked App</div>);
jest.mock('./UserPage', () => () => <div>Mocked UserPage</div>);
jest.mock('./RepoPage', () => () => <div>Mocked RepoPage</div>);
jest.mock('./DevTools', () => () => <div>Mocked DevTools</div>);
jest.mock('../app/store', () => ({
  store: {
    getState: jest.fn(),
    subscribe: jest.fn(),
    dispatch: jest.fn(),
  },
}));

describe('Root Component', () => {
  it('renders without crashing', () => {
    const { getByText } = render(
      <Provider store={store}>
        <Router>
          <Root />
        </Router>
      </Provider>
    );

    expect(getByText('Mocked App')).toBeInTheDocument();
    expect(getByText('Mocked DevTools')).toBeInTheDocument();
  });

  it('renders UserPage for user route', () => {
    window.history.pushState({}, 'User Page', '/user123');
    const { getByText } = render(
      <Provider store={store}>
        <Router>
          <Root />
        </Router>
      </Provider>
    );

    expect(getByText('Mocked UserPage')).toBeInTheDocument();
  });

  it('renders RepoPage for repo route', () => {
    window.history.pushState({}, 'Repo Page', '/user123/repo123');
    const { getByText } = render(
      <Provider store={store}>
        <Router>
          <Root />
        </Router>
      </Provider>
    );

    expect(getByText('Mocked RepoPage')).toBeInTheDocument();
  });
});