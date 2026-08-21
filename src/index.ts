export { store } from './app/store';
export type { RootState, AppDispatch } from './app/store';
export { useAppDispatch, useAppSelector } from './app/hooks';

export type { PayloadAction, ThunkAction, Action, AnyAction } from '@reduxjs/toolkit';

/** @deprecated Use feature‑specific action types instead. */
export const __DO_NOT_USE__ActionTypes = {} as const;