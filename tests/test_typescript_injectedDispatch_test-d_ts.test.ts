import type { Action, Dispatch, UnknownAction } from '@reduxjs/toolkit'
     import type { ThunkDispatch } from 'redux-thunk'
     import { expectTypeOf } from 'expect-type' // or vitest/tsd equivalent

     // Simulate RTK store types
     type RootState = { counter: number }
     type AppDispatch = ThunkDispatch<RootState, unknown, UnknownAction>

     // Modern hook signature
     declare function useAppDispatch(): () => AppDispatch