import React from 'react';
import { render } from '@testing-library/react';
import { useAppSelector } from '../../app/hooks';
import Posts from './Posts';
import { selectAllPosts } from '../posts/postsSlice';

jest.mock('../../app/hooks');
jest.mock('../posts/postsSlice');

describe('Posts Component', () => {
  it('renders a list of posts', () => {
    const mockPosts = [
      { title: 'Post 1' },
      { title: 'Post 2' },
      { title: 'Post 3' },
    ];
    useAppSelector.mockReturnValue(mockPosts);

    const { getByText } = render(<Posts />);

    mockPosts.forEach(post => {
      expect(getByText(post.title)).toBeInTheDocument();
    });
  });

  it('renders an empty list when there are no posts', () => {
    useAppSelector.mockReturnValue([]);

    const { container } = render(<Posts />);

    expect(container.querySelector('ul').children.length).toBe(0);
  });

  it('handles null posts gracefully', () => {
    useAppSelector.mockReturnValue(null);

    const { container } = render(<Posts />);

    expect(container.querySelector('ul').children.length).toBe(0);
  });
});