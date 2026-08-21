import React from 'react';
import { render, screen } from '@testing-library/react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUser, fetchStarred } from '../user/userSlice';
import UserPage from './UserPage';
import { jest } from '@jest/globals';

jest.mock('react-router-dom', () => ({
  useParams: jest.fn(),
}));

jest.mock('../../app/hooks', () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
}));

jest.mock('../user/userSlice', () => ({
  fetchUser: jest.fn(),
  fetchStarred: jest.fn(),
}));

jest.mock('../components/User', () => () => <div>User Component</div>);
jest.mock('../components/Repo', () => () => <div>Repo Component</div>);
jest.mock('../components/List', () => ({ renderItem, items, onLoadMoreClick, loadingLabel }) => (
  <div>
    List Component
    {items.map(renderItem)}
    <button onClick={onLoadMoreClick}>Load More</button>
    <div>{loadingLabel}</div>
  </div>
));

describe('UserPage', () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
  });

  it('should dispatch fetchUser and fetchStarred on mount', () => {
    (useParams as jest.Mock).mockReturnValue({ login: 'testuser' });
    (useAppSelector as jest.Mock).mockReturnValueOnce(null); // user
    (useAppSelector as jest.Mock).mockReturnValueOnce({ ids: [] }); // starredPagination
    (useAppSelector as jest.Mock).mockReturnValueOnce([]); // starredRepos
    (useAppSelector as jest.Mock).mockReturnValueOnce([]); // starredRepoOwners

    render(<UserPage />);

    expect(mockDispatch).toHaveBeenCalledWith(fetchUser('testuser'));
    expect(mockDispatch).toHaveBeenCalledWith(fetchStarred('testuser'));
  });

  it('should render loading message when user is not available', () => {
    (useParams as jest.Mock).mockReturnValue({ login: 'testuser' });
    (useAppSelector as jest.Mock).mockReturnValueOnce(null); // user

    render(<UserPage