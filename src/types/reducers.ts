import type { PayloadAction, AsyncThunk, SerializedError } from '@reduxjs/toolkit';

/**
 * Standardized error payload used across async thunks and RTK Query endpoints.
 * Ensures consistent error handling throughout the application.
 */
export interface StandardizedError {
  /** Human‑readable error message */
  message: string;
  /** Optional machine‑readable error code */
  code?: string;
  /** Optional HTTP status code */
  status?: number;
}

/**
 * Generic configuration for `createAsyncThunk