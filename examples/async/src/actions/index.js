// File Path: src/features/posts/postsSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

interface Post {
  id: string;
  title: string;
  // Add other post properties as needed
}

interface PostsState {
  items: Post[];
  isFetching: boolean;
  didInvalidate: boolean;
  lastUpdated: number | null;
}

interface PostsBySubredditState {
  [subreddit: string]: PostsState;
}

const initialState: PostsBySubredditState = {};

export const fetchPosts = createAsyncThunk<
  { subreddit: string; posts: Post[]; receivedAt: number },
  string,
  { rejectValue: { message: string } }
>('posts/fetchPosts', async (subreddit, { rejectWithValue }) => {
  try {
    const response = await fetch(`https://www.reddit.com/r/${subreddit}.json`);
    const json = await response.json();
    const posts = json.data.children.map((child: any) => child.data);
    return { subreddit, posts, receivedAt: Date.now() };
  } catch (error) {
    return rejectWithValue({ message: 'Failed to fetch posts' });
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    selectSubreddit(state, action: PayloadAction<string>) {
      // Logic for selecting subreddit can be handled here if needed
    },
    invalidateSubreddit(state, action: PayloadAction<string>) {
      const subreddit = action.payload;
      if (state[subreddit]) {
        state[subreddit].didInvalidate = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state, action) => {
        const subreddit = action.meta.arg;
        if (!state[subreddit]) {
          state[subreddit] = {
            items: [],
            isFetching: true,
            didInvalidate: false,
            lastUpdated: null,
          };
        } else {
          state[subreddit].isFetching = true;
          state[subreddit].didInvalidate = false;
        }
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        const { subreddit, posts, receivedAt } = action.payload;
        state[subreddit] = {
          items: posts,
          isFetching: false,
          didInvalidate: false,
          lastUpdated: receivedAt,
        };
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        const subreddit = action.meta.arg;
        if (state[subreddit]) {
          state[subreddit].isFetching = false;
        }
      });
  },
});

export const { selectSubreddit, invalidateSubreddit } = postsSlice.actions;

export const shouldFetchPosts = (state: RootState, subreddit: string): boolean => {
  const posts = state.posts[subreddit];
  if (!posts) {
    return true;
  }
  if (posts.isFetching) {
    return false;
  }
  return posts.didInvalidate;
};

export const fetchPostsIfNeeded = (subreddit: string) => (dispatch: AppDispatch, getState: () => RootState) => {
  if (shouldFetchPosts(getState(), subreddit)) {
    return dispatch(fetchPosts(subreddit));
  }
};

export default postsSlice.reducer;