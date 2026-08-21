/**
 * Utility functions for object type checks.
 *
 * This module provides a type‑guard to determine whether a given value is a
 * plain JavaScript object (i.e., created via `{}`/`new Object()` or
 * `Object.create(null)`). It is used throughout the codebase to safely narrow
 * `unknown` values to `Record<string, unknown>` without relying on external
 * libraries.
 */

/**
 * Determines if the supplied value is a plain object.
 *
 * @param obj - The value to inspect.
 * @returns `true` if `obj` is a plain object; otherwise `false`.
 */
export function isPlainObject(obj: unknown): obj is Record<string, unknown> {
  if (typeof obj !== 'object' || obj === null) {
    return false;
  }

  const proto = Object.getPrototypeOf(obj);
  return proto === Object.prototype || proto === null;
}

export default isPlainObject;