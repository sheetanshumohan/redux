import { combineReducers, Reducer, UnknownAction } from '@reduxjs/toolkit'

describe('combineReducers behavior', () => {
  it('throws an error if a reducer returns undefined for its initial state', () => {
    const counterReducer: Reducer<number, UnknownAction> = (state = 0, action) => {
      switch (action.type) {
        case 'increment':
          return state + 1
        case 'decrement':
          return state - 1
        default:
          return undefined as unknown as number
      }
    }

    const reducer = combineReducers({ counter: counterReducer })

    expect(() => reducer(undefined, { type: 'increment' } as UnknownAction)).toThrow(
      /"counter".*initial state/
    )
  })

  it('catches error thrown in reducer when initializing and re-throw', () => {
    const counterReducer: Reducer<number, UnknownAction> = () => {
      throw new Error('boom')
    }

    const reducer = combineReducers({ counter: counterReducer })

    expect(() => reducer(undefined, { type: 'increment' } as UnknownAction)).toThrow(
      /"counter".*initial state/
    )
  })

  it('maintains referential equality if the reducers it is combining do', () => {
    const counterReducer: Reducer<number, UnknownAction> = (state = 0, action) =>
      action.type === 'increment' ? state + 1 : state

    const reducer = combineReducers({ counter: counterReducer })

    const s1 = reducer(undefined, { type: 'increment' } as UnknownAction)
    const s2 = reducer(s1, { type: 'increment' } as UnknownAction)
    const s3 = reducer(s2, { type: 'noop' } as UnknownAction)

    expect(s2).not.toBe(s1)
    expect(s3).toBe(s2)
  })

  it('does not have referential equality if one of the reducers changes something', () => {
    const counterReducer: Reducer<number, UnknownAction> = (state = 0, action) =>
      action.type === 'increment' ? state + 1 : state

    const stackReducer: Reducer<string[], UnknownAction> = (state = [], action) =>
      action.type === 'push' ? [...state, 'a'] : state