import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Repo from './Repo';

describe('Repo Component', () => {
  it('renders repo name and owner with links', () => {
    const repo = { name: 'test-repo', description: 'A test repository' };
    const owner = { login: 'test-user' };

    const { getByText } = render(
      <MemoryRouter>
        <Repo repo={repo} owner={owner} />
      </MemoryRouter>
    );

    const repoLink = getByText('test-repo');
    const ownerLink = getByText('test-user');

    expect(repoLink).toBeInTheDocument();
    expect(ownerLink).toBeInTheDocument();
    expect(repoLink.closest('a')).toHaveAttribute('href', '/test-user/test-repo');
    expect(ownerLink.closest('a')).toHaveAttribute('href', '/test-user');
  });

  it('renders description if provided', () => {
    const repo = { name: 'test-repo', description: 'A test repository' };
    const owner = { login: 'test-user' };

    const { getByText } = render(
      <MemoryRouter>
        <Repo repo={repo} owner={owner} />
      </MemoryRouter>
    );

    const description = getByText('A test repository');
    expect(description).toBeInTheDocument();
  });

  it('does not render description if not provided', () => {
    const repo = { name: 'test-repo' };
    const owner = { login: 'test-user' };

    const { queryByText } = render(
      <MemoryRouter>
        <Repo repo={repo} owner={owner} />
      </MemoryRouter>
    );

    const description = queryByText('A test repository');
    expect(description).not.toBeInTheDocument();
  });
});