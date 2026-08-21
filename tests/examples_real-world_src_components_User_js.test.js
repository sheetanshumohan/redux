import { render } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import User from './User';

describe('User Component', () => {
  it('renders user with login and avatar', () => {
    const user = {
      login: 'johndoe',
      avatarUrl: 'http://example.com/avatar.jpg',
    };

    const { getByAltText, getByText } = render(
      <Router>
        <User user={user} />
      </Router>
    );

    expect(getByAltText('johndoe')).toHaveAttribute('src', 'http://example.com/avatar.jpg');
    expect(getByText('johndoe')).toBeInTheDocument();
  });

  it('renders user with name', () => {
    const user = {
      login: 'johndoe',
      avatarUrl: 'http://example.com/avatar.jpg',
      name: 'John Doe',
    };

    const { getByText } = render(
      <Router>
        <User user={user} />
      </Router>
    );

    expect(getByText('johndoe (John Doe)')).toBeInTheDocument();
  });

  it('renders link to user profile', () => {
    const user = {
      login: 'johndoe',
      avatarUrl: 'http://example.com/avatar.jpg',
    };

    const { getByRole } = render(
      <Router>
        <User user={user} />
      </Router>
    );

    expect(getByRole('link')).toHaveAttribute('href', '/johndoe');
  });

  it('handles missing optional name gracefully', () => {
    const user = {
      login: 'johndoe',
      avatarUrl: 'http://example.com/avatar.jpg',
    };

    const { queryByText } = render(
      <Router>
        <User user={user} />
      </Router>
    );

    expect(queryByText('(John Doe)')).not.toBeInTheDocument();
  });
});