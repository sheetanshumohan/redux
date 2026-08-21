/**
 * Centralized Redux Toolkit type exports.
 *
 * This file replaces the legacy custom store type definitions with
 * strict TypeScript types provided by Redux Toolkit. It is used throughout
 * the application to type the store, dispatch, and related utilities.
 *
 * The architecture now follows a feature‑sliced structure with a single
 * `configureStore` call located in `src/app/store.ts`.  Types exported here
 * are imported by feature slices, thunks, and UI components via the typed
 * hooks defined in `src/app/hooks.ts`.
 */

import type {
  Action,
  AnyAction,
  Dispatch as ReduxDispatch,
  Store as ReduxStore,
  Unsubscribe,
  ListenerCallback,
  StoreEnhancer,
  Reducer,
} from '@reduxjs/toolkit'

/**
 * Dispatch type that mirrors Redux Toolkit's `Dispatch`.
 *
 * @template A The type of actions that may be dispatched.
 */
export type Dispatch<A extends Action = AnyAction> = ReduxDispatch<A>

/**
 * Observable pattern used by Redux for state change subscriptions.
 */
export type Observable<T> = {
  /**
   * Subscribe to state changes.
   *
   * @param observer An object with an optional `next` method that receives
   *                 the latest state.
   * @returns An object with an `unsubscribe` method.
   */
  subscribe: (observer: Observer<T>) => { unsubscribe: Unsubscribe }
  [Symbol.observable](): Observable<T>
}

/**
 * Observer used by `Observable.subscribe`.
 */
export type Observer<T> = {
  /** Called with the next emitted value. */
  next?(value: T): void
}

/**
 * Store interface that includes optional state extensions.
 *
 * Extends Redux Toolkit's `Store` while preserving the legacy `StateExt`
 * generic used throughout the codebase.
 *
 * @template S       The base state shape.
 * @template A       The action type.
 * @template StateExt Optional extension added by store enhancers.
 */
export interface Store<
  S = unknown,
  A extends Action = AnyAction,
  StateExt = unknown
> extends ReduxStore<S & StateExt, A> {
  /** Returns a minimal observable of state changes. */
  [Symbol.observable](): Observable<S & StateExt>
}

/**
 * Utility type used in the original codebase to map an empty generic to
 * `unknown`. Retained for compatibility.
 */
export type UnknownIfNonSpecific<T> = {} extends T ? unknown : T

/**
 * Store creator signatures compatible with Redux Toolkit's `configureStore`.
 *
 * These overloads allow creation of a store with or without a preloaded
 * state and with optional store enhancers.
 */
export interface StoreCreator {
  /**
   * Create a store without preloaded state.
   *
   * @param reducer   Root reducer.
   * @param enhancer  Optional store enhancer.
   */
  <S, A extends Action, Ext = {}, StateExt = {}>(
    reducer: Reducer<S, A>,
    enhancer?: StoreEnhancer<Ext, StateExt>
  ): Store<S, A, StateExt> & Ext

  /**
   * Create a store with preloaded state.
   *
   * @param reducer        Root reducer.
   * @param preloadedState Optional initial state.
   * @param enhancer       Optional store enhancer.
   */
  <
    S,
    A extends Action,
    Ext = {},
    StateExt = {},
    PreloadedState = S
  >(
    reducer: Reducer<S, A, PreloadedState>,
    preloadedState?: PreloadedState,
    enhancer?: StoreEnhancer<Ext, StateExt>
  ): Store<S, A, StateExt> & Ext
}

/* Re‑export commonly used types for convenience */
export type { Unsubscribe, ListenerCallback, StoreEnhancer }