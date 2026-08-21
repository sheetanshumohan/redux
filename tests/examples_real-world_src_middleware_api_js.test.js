import { describe, it, expect, vi } from 'vitest';
import { normalize, schema } from 'normalizr';
import { camelizeKeys } from 'humps';
import { createApiThunk, Schemas } from './api';

vi.mock('normalizr', () => ({
  normalize: vi.fn(),
  schema: {
    Entity: vi.fn(),
  },
}));

vi.mock('humps', () => ({
  camelizeKeys: vi.fn(),
}));

vi.mock('@reduxjs/toolkit', () => ({
  createAsyncThunk: vi.fn(),
}));

global.fetch = vi.fn();

describe('getNextPageUrl', () => {
  const { getNextPageUrl } = require('./api');

  it('should return null if no link header is present', () => {
    const response = new Response(null, { headers: {} });
    expect(getNextPageUrl(response)).toBeNull();
  });

  it('should return null if no next link is present', () => {
    const response = new Response(null, { headers: { link: '<https://api.github.com>; rel="prev"' } });
    expect(getNextPageUrl(response)).toBeNull();
  });

  it('should return the next page URL if present', () => {
    const response = new Response(null, { headers: { link: '<https://api.github.com/next>; rel="next"' } });
    expect(getNextPageUrl(response)).toBe('https://api.github.com/next');
  });
});

describe('callApi', () => {
  const { callApi } = require('./api');

  beforeEach(() => {
    fetch.mockClear();
    camelizeKeys.mockClear();
    normalize.mockClear();
  });

  it('should call fetch with the correct URL', async () => {
    fetch.mockResolvedValueOnce(new Response(JSON.stringify({}), { status: 200 }));
    await callApi('endpoint', Schemas.USER);
    expect(fetch).toHaveBeenCalledWith('https://api.github.com/endpoint');
  });

  it('should throw an error if response is not ok', async () => {
    fetch.mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Not Found' }), { status: 404 }));
    await expect(callApi('endpoint', Schemas.USER)).rejects.toEqual({ error: 'Not Found' });
  });

  it('should return normalized data and nextPageUrl', async () => {
    const jsonResponse = { data: 'test' };
    fetch.mockResolvedValueOnce(new Response(JSON.stringify(jsonResponse), { status: 200 }));
    camelizeKeys.mockReturnValueOnce(jsonResponse);
    normalize.mockReturnValueOnce({ entities: {}, result: {} });

    const result = await callApi('endpoint', Schemas.USER);
    expect(result).toEqual({ entities: {}, result: {}, nextPageUrl: null });
  });
});

describe('createApiThunk', () => {
  const { createApiThunk } = require('./api');
  const mockGetState = vi.fn();
  const mockRejectWithValue = vi.fn();

  it('should throw an error if endpoint is not a string', async () => {
    const thunk = createApiThunk({ endpoint: () => 123, schema: Schemas.USER, types: ['REQUEST', 'SUCCESS', 'FAILURE'] });
    await thunk(null, { getState: mockGetState, rejectWithValue: mockRejectWithValue });
    expect(mockRejectWithValue).toHaveBeenCalledWith('Specify a string endpoint URL.');
  });

  it('should throw an error if schema is not provided', async () => {
    const thunk = createApiThunk({ endpoint: 'endpoint', schema: null, types: ['REQUEST', 'SUCCESS', 'FAILURE'] });
    await thunk(null, { getState: mockGetState, rejectWithValue