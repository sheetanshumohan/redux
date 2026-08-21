import { createSlice, combineSlices, configureStore, PayloadAction, createAction, createAsyncThunk } from '@reduxjs/toolkit'
import { expectTypeOf } from 'vitest'

describe('Redux Toolkit Type Tests', () => {
  test('createSlice generates typed reducers and enforces PayloadAction safety', () => {
    const counterSlice = createSlice({
      name: 'counter',
      initialState: 0,
      reducers: {
        increment: (state, action: PayloadAction<number>) => state + action.payload,
        decrement: (state, action: PayloadAction<number>) => state - action.payload,
        incrementByAmount: (state, action: PayloadAction<{ amount: number; multiplier: number }>) =>
          state + action.payload.amount * action.payload.multiplier,
      },
    })

    const { increment, decrement, incrementByAmount } = counterSlice.actions
    const reducer = counterSlice.reducer

    // Initial state inference
    expectTypeOf(reducer(undefined, { type: '@@INIT' })).toEqualTypeOf<number>()

    // Action payload type safety
    expectTypeOf(reducer(0, increment(10))).toEqualTypeOf<number>()
    expectTypeOf(reducer(0, decrement(5))).toEqualTypeOf<number>()
    expectTypeOf(reducer(0, incrementByAmount({ amount: 2, multiplier: 3 }))).toEqualTypeOf<number>()

    // Unknown action handling preserves state type