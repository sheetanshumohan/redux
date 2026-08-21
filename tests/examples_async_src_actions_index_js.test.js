import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import postsReducer, {
  fetchPosts,
  selectSubreddit,
  invalidateSubreddit,
  shouldFetchPosts,
  fetchPostsIfNeeded,
} from './index';

describe('postsSlice reducer', () => {
  const initialState = {};

  it('should return initial state when passed undefined', () => {
    expect(postsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle selectSubreddit', () => {
    const nextState = postsReducer(initialState, selectSubreddit('reactjs'));
    expect(nextState).toEqual(initialState);
  });