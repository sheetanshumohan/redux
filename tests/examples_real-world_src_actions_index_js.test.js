import { configureStore } from '@reduxjs/toolkit';
import { fetchUser, fetchRepo, fetchStarred, fetchStargazers, resetErrorMessage } from './githubSlice';
import { CALL_API } from '../../middleware/api';

jest.mock('../../middleware/api', () => ({
  CALL_API: Symbol('CALL_API'),
}));

describe('githubSlice async thunks', () => {
  let store;
  let dispatchMock;

  beforeEach(() => {
    dispatchMock = jest.fn();
    store = configureStore({
      reducer: {
        github: (state = {}, action) => state,
      },
    });
    store.dispatch = dispatchMock;
  });

  test('fetchUser - should dispatch USER_SUCCESS on successful fetch', async () => {
    dispatchMock.mockResolvedValueOnce({ type: 'USER_SUCCESS' });

    await store.dispatch(fetchUser('testuser'));

    expect(dispatchMock).toHaveBeenCalledWith({
      [CALL_API]: {
        types: ['USER_REQUEST', 'USER_SUCCESS', 'USER_FAILURE'],
        endpoint: 'users/testuser',
        schema: expect.anything(),
      },
    });
  });

  test('fetchUser - should handle error and dispatch USER_FAILURE', async () => {
    const error = new Error('Network Error');
    dispatchMock.mockRejectedValueOnce(error);

    const result = await store.dispatch(fetchUser('testuser'));

    expect(result.payload).toEqual({ message: 'Network Error' });
  });

  test('fetchRepo - should dispatch REPO_SUCCESS on successful fetch', async () => {
    dispatchMock.mockResolvedValueOnce({ type: 'REPO_SUCCESS' });

    await store.dispatch(fetchRepo('testrepo'));

    expect(dispatchMock).toHaveBeenCalledWith({
      [CALL_API]: {
        types: ['REPO_REQUEST', 'REPO_SUCCESS', 'REPO_FAILURE'],
        endpoint: 'repos/testrepo',
        schema: expect.anything(),
      },
    });
  });

  test('fetchRepo - should handle error and dispatch REPO_FAILURE', async () => {
    const error = new Error('Network Error');
    dispatchMock.mockRejectedValueOnce(error);

    const result = await store.dispatch(fetchRepo('testrepo'));

    expect(result.payload).toEqual({ message: 'Network Error' });
  });

  test('fetchStarred - should dispatch STARRED_SUCCESS on successful fetch', async () => {
    dispatchMock.mockResolvedValueOnce({ type: 'STARRED_SUCCESS' });

    await store.dispatch(fetchStarred({ login: 'testuser' }));

    expect(dispatchMock).toHaveBeenCalledWith({
      [CALL_API]: {
        types: ['STARRED_REQUEST', 'STARRED_SUCCESS', 'STARRED_FAILURE'],
        endpoint: 'users/testuser/starred',
        schema: expect.anything(),
      },
    });
  });

  test('fetchStarred - should handle error and dispatch STARRED_FAILURE', async () => {
    const error = new Error('Network Error');
    dispatchMock.mockRejectedValueOnce(error);

    const result = await store.dispatch(fetchStarred({ login: 'testuser' }));

    expect(result.payload).toEqual({ message: 'Network Error' });
  });

  test('fetchStargazers - should dispatch STARGAZERS_SUCCESS on successful fetch', async () => {
    dispatchMock.mockResolvedValueOnce({ type: 'STARGAZERS_SUCCESS' });

    await store.dispatch(fetchStargazers({ fullName: 'testrepo' }));

    expect(dispatchMock).toHaveBeenCalledWith({
      [CALL_API]: {
        types: ['STARGAZERS_REQUEST', 'STARGAZERS_SUCCESS', 'STARGAZERS_FAILURE'],
        endpoint: 'repos/testrepo/stargazers',
        schema: expect.anything(),
      },
    });
  });

  test('fetchStargazers - should handle error and dispatch STARGAZERS_FAILURE', async () => {
    const error = new Error('Network Error');
    dispatchMock.mockRejectedValueOnce(error);

    const result = await store.dispatch(fetchStargazers({ fullName: 'testrepo' }));

    expect(result.payload).toEqual({ message: 'Network Error' });
  });
});

describe('githubSlice reducers', () => {
  test('resetErrorMessage - should reset error message', () => {
    const initialState = { errorMessage: 'Some error' };
    const action = resetErrorMessage();
    const state = githubSlice.reducer(initialState, action);

    expect(state.errorMessage).toBeNull();
  });
});