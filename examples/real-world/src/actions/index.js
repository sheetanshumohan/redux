// File Path: src/features/github/githubSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';
import { CALL_API, Schemas } from '../../middleware/api';

// Define types for the state
interface User {
  login: string;
  // other user fields
}

interface Repo {
  fullName: string;
  // other repo fields
}

interface PaginationState {
  nextPageUrl?: string;
  pageCount: number;
}

interface GithubState {
  entities: {
    users: Record<string, User>;
    repos: Record<string, Repo>;
  };
  pagination: {
    starredByUser: Record<string, PaginationState>;
    stargazersByRepo: Record<string, PaginationState>;
  };
  errorMessage: string | null;
}

// Initial state
const initialState: GithubState = {
  entities: {
    users: {},
    repos: {},
  },
  pagination: {
    starredByUser: {},
    stargazersByRepo: {},
  },
  errorMessage: null,
};

// Async thunks
export const fetchUser = createAsyncThunk(
  'github/fetchUser',
  async (login: string, { getState, dispatch, rejectWithValue }) => {
    const state = getState() as RootState;
    const user = state.github.entities.users[login];
    if (user) {
      return null;
    }
    try {
      const response = await dispatch({
        [CALL_API]: {
          types: ['USER_REQUEST', 'USER_SUCCESS', 'USER_FAILURE'],
          endpoint: `users/${login}`,
          schema: Schemas.USER,
        },
      });
      return response;
    } catch (error) {
      return rejectWithValue({ message: error.message });
    }
  }
);

export const fetchRepo = createAsyncThunk(
  'github/fetchRepo',
  async (fullName: string, { getState, dispatch, rejectWithValue }) => {
    const state = getState() as RootState;
    const repo = state.github.entities.repos[fullName];
    if (repo) {
      return null;
    }
    try {
      const response = await dispatch({
        [CALL_API]: {
          types: ['REPO_REQUEST', 'REPO_SUCCESS', 'REPO_FAILURE'],
          endpoint: `repos/${fullName}`,
          schema: Schemas.REPO,
        },
      });
      return response;
    } catch (error) {
      return rejectWithValue({ message: error.message });
    }
  }
);

export const fetchStarred = createAsyncThunk(
  'github/fetchStarred',
  async ({ login, nextPage }: { login: string; nextPage?: boolean }, { getState, dispatch, rejectWithValue }) => {
    const state = getState() as RootState;
    const { nextPageUrl = `users/${login}/starred`, pageCount = 0 } = state.github.pagination.starredByUser[login] || {};
    if (pageCount > 0 && !nextPage) {
      return null;
    }
    try {
      const response = await dispatch({
        [CALL_API]: {
          types: ['STARRED_REQUEST', 'STARRED_SUCCESS', 'STARRED_FAILURE'],
          endpoint: nextPageUrl,
          schema: Schemas.REPO_ARRAY,
        },
      });
      return response;
    } catch (error) {
      return rejectWithValue({ message: error.message });
    }
  }
);

export const fetchStargazers = createAsyncThunk(
  'github/fetchStargazers',
  async ({ fullName, nextPage }: { fullName: string; nextPage?: boolean }, { getState, dispatch, rejectWithValue }) => {
    const state = getState() as RootState;
    const { nextPageUrl = `repos/${fullName}/stargazers`, pageCount = 0 } = state.github.pagination.stargazersByRepo[fullName] || {};
    if (pageCount > 0 && !nextPage) {
      return null;
    }
    try {
      const response = await dispatch({
        [CALL_API]: {
          types: ['STARGAZERS_REQUEST', 'STARGAZERS_SUCCESS', 'STARGAZERS_FAILURE'],
          endpoint: nextPageUrl,
          schema: Schemas.USER_ARRAY,
        },
      });
      return response;
    } catch (error) {
      return rejectWithValue({ message: error.message });
    }
  }
);

// Slice
const githubSlice = createSlice({
  name: 'github',
  initialState,
  reducers: {
    resetErrorMessage(state) {
      state.errorMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.rejected, (state, action) => {
        state.errorMessage = action.payload?.message || 'Failed to fetch user';
      })
      .addCase(fetchRepo.rejected, (state, action) => {
        state.errorMessage = action.payload?.message || 'Failed to fetch repo';
      })
      .addCase(fetchStarred.rejected, (state, action) => {
        state.errorMessage = action.payload?.message || 'Failed to fetch starred repos';
      })
      .addCase(fetchStargazers.rejected, (state, action) => {
        state.errorMessage = action.payload?.message || 'Failed to fetch stargazers';
      });
  },
});

export const { resetErrorMessage } = githubSlice.actions;

export default githubSlice.reducer;

// Selectors
export const selectUser = (state: RootState, login: string) => state.github.entities.users[login];
export const selectRepo = (state: RootState, fullName: string) => state.github.entities.repos[fullName];
export const selectStarredPagination = (state: RootState, login: string) => state.github.pagination.starredByUser[login];
export const selectStargazersPagination = (state: RootState, fullName: string) => state.github.pagination.stargazersByRepo[fullName];
export const selectErrorMessage = (state: RootState) => state.github.errorMessage;