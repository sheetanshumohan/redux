/**
 * Utility module providing a function composition helper.
 *
 * The `compose` function composes single‑argument functions from right to left.
 * The rightmost function can accept multiple arguments, which defines the
 * signature of the resulting composite function.
 *
 * This implementation preserves the original public API while using strict
 * TypeScript typings and avoiding `any`. It works with any number of functions
 * and returns a new function that pipes the output of each function into the
 * next, starting from the rightmost.
 */

type Func<T extends unknown[], R> = (...a: T) => R;
type AnyFunc = (...args: unknown[]) => unknown;

/**
 * Composes single‑argument functions from right to left. The rightmost
 * function can take multiple arguments as it provides the signature for the
 * resulting composite function.
 *
 * @param funcs The functions to compose.
 * @returns A function obtained by composing the argument functions from right
 *   to left. For example, `compose(f, g, h)` is identical to doing
 *   `(...args) => f(g(h(...args)))`.
 */
export default function compose(): <R>(a: R) => R;
export default function compose<F extends (...args: unknown[]) => unknown>(f: F): F;

/* two functions */
export default function compose<A, T extends unknown[], R>(
  f1: (a: A) => R,
  f2: Func<T, A>
): Func<T, R>;

/* three functions */
export default function compose<A, B, T extends unknown[], R>(
  f1: (b: B) => R,
  f2: (a: A) => B,
  f3: Func<T, A>
): Func<T, R>;

/* four functions */
export default function compose<A, B, C, T extends unknown[], R>(
  f1: (c: C) => R,
  f2: (b: B) => C,
  f3: (a: A) => B,
  f4: Func<T, A>
): Func<T, R>;

/* rest (rightmost may accept multiple arguments) */
export default function compose<R>(
  f1: (a: unknown) => R,
  ...funcs: ((...args: unknown[]) => unknown)[]
): (...args: unknown[]) => R;

/* generic rest */
export default function compose<R>(...funcs: ((...args: unknown[]) => unknown)[]): (...args: unknown[]) => R;

/* implementation */
export default function compose(...funcs: AnyFunc[]) {
  if (funcs.length === 0) {
    // Identity function – infers the argument type for downstream inference.
    return <T>(arg: T) => arg;
  }

  if (funcs.length === 1) {
    return funcs[0];
  }

  // Reduce right‑to‑left, preserving the ability to accept any arguments.
  return funcs.reduce(
    (a, b) =>
      (...args: unknown[]) =>
        a(b(...args))
  );
}