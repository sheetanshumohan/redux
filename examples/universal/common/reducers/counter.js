// File Path: src/features/counter/counterSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    setCounter(state, action: PayloadAction<number>) {
      state.value = action.payload;
    },
    incrementCounter(state) {
      state.value += 1;
    },
    decrementCounter(state) {
      state.value -= 1;
    },
  },
});

export const { setCounter, incrementCounter, decrementCounter } = counterSlice.actions;

export default counterSlice.reducer;