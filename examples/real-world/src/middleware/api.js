import { normalize, schema } from 'normalizr';
import { camelizeKeys } from 'humps';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '../app/store';

const getNextPageUrl = (response: Response): string | null => {
  const link = response.headers.get('link');
  if (!link) {
    return null;
  }

  const nextLink = link.split(',').find(s => s.indexOf('rel="next"') > -1);
  if (!nextLink) {
    return null;
  }

  return nextLink.trim().split(';')[0].slice(1, -1);
};

const API_ROOT = 'https://api.github.com/';

const callApi = async (endpoint: string, schema: schema.Entity): Promise<any> => {
  const fullUrl = endpoint.indexOf(API_ROOT) === -1 ? API_ROOT + endpoint : endpoint;

  const response = await fetch(fullUrl);
  const json = await response.json();

  if (!response.ok) {
    throw json;
  }

  const camelizedJson = camelizeKeys(json);
  const nextPageUrl = getNextPageUrl(response);

  return {
    ...normalize(camelizedJson, schema),
    nextPageUrl,
  };
};

const userSchema = new schema.Entity(
  'users',
  {},
  {
    idAttribute: (user: { login: string }) => user.login.toLowerCase(),
  }
);

const repoSchema = new schema.Entity(
  'repos',
  {
    owner: userSchema,
  },
  {
    idAttribute: (repo: { fullName: string }) => repo.fullName.toLowerCase(),
  }
);

export const Schemas = {
  USER: userSchema,
  USER_ARRAY: [userSchema],
  REPO: repoSchema,
  REPO_ARRAY: [repoSchema],
};

interface CallApiAction {
  endpoint: string | ((state: RootState) => string);
  schema: schema.Entity;
  types: [string, string, string];
}

export const createApiThunk = (action: CallApiAction) => {
  const { endpoint, schema, types } = action;

  return createAsyncThunk(
    types[1],
    async (_, { getState, rejectWithValue }) => {
      try {
        const resolvedEndpoint = typeof endpoint === 'function' ? endpoint(getState() as RootState) : endpoint;
        if (typeof resolvedEndpoint !== 'string') {
          throw new Error('Specify a string endpoint URL.');
        }
        if (!schema) {
          throw new Error('Specify one of the exported Schemas.');
        }
        if (!Array.isArray(types) || types.length !== 3) {
          throw new Error('Expected an array of three action types.');
        }
        if (!types.every(type => typeof type === 'string')) {
          throw new Error('Expected action types to be strings.');
        }

        return await callApi(resolvedEndpoint, schema);
      } catch (error) {
        return rejectWithValue(error.message || 'Something bad happened');
      }
    }
  );
};