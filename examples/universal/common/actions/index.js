// File Path: src/features/counter/counterSlice.ts

import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const incrementAsync = createAsyncThunk(
  'counter/incrementAsync',
  async (delay: number = 1000, { dispatch }) => {
    return new Promise<void>((resolve) =>
      setTimeout(() => {
        dispatch(increment());
        resolve();
      }, delay)
    );
  }
);

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    set: (state, action: PayloadAction<number>) => {
      state.value = action.payload;
    },
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementIfOdd: (state) => {
      if (state.value % 2 !== 0) {
        state.value += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(incrementAsync.fulfilled, (state) => {
      // No additional state changes needed as increment is dispatched directly
    });
  },
});

export const { set, increment, decrement, incrementIfOdd } = counterSlice.actions;

export const selectCounter = (state: RootState) => state.counter.value;

export default counterSlice.reducer;