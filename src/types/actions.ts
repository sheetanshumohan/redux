/**
 * Core Redux action types for the application.
 *
 * This file has been updated to align with Redux Toolkit (RTK) conventions.
 * It defines the minimal set of types required for action objects, action
 * creators, and collections of action creators.  The types are intentionally
 * lightweight and avoid any runtime dependencies, making them suitable for
 * use across both slice reducers and RTK Query endpoints.
 *
 * The original implementation used a mix of `interface` and `type` to
 * represent actions.  In the modern architecture we keep the same public
 * API but replace any `any` usage with `unknown` to enforce strict typing.
 *
 * @module src/types/actions
 */

export type Action<T extends string = string> = {
  /** The action type string. */
  type: T
}

/**
 * An action type that accepts any additional properties.
 *
 * This is primarily used by reducers that need to handle actions with
 * arbitrary payloads.  It deliberately does not extend `Action` to avoid
 * accidental index signatures on more specific action types.
 */
export interface UnknownAction extends Action {
  /** Allows any extra properties to be defined in an action. */
  [extraProps: string]: unknown
}

/**
 * An action type that accepts any additional properties.
 *
 * @deprecated Use {@link Action} or {@link UnknownAction} instead.
 */
export interface AnyAction extends Action {
  /** Allows any extra properties to be defined in an action. */
  [extraProps: string]: unknown
}

/* action creators */

/**
 * A function that creates an action.
 *
 * @template A The returned action type.
 * @template P The tuple type of the function's arguments.
 */
export interface ActionCreator<A, P extends unknown[] = unknown[]> {
  (...args: P): A
}

/**
 * An object whose values are action creator functions.
 *
 * @template A The action type returned by each creator.
 * @template P The tuple type of the arguments for each creator.
 */
export interface ActionCreatorsMapObject<A = unknown, P extends unknown[] = unknown[]> {
  [key: string]: ActionCreator<A, P>
}