import { useAppDispatch } from './app/hooks';
import type { AppDispatch } from './app/store';

export const useTypedDispatch = (): AppDispatch => useAppDispatch();