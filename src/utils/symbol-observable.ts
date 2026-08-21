/**
 * Utility to obtain the observable identifier used by libraries such as
 * `redux-observable`. It returns the native `Symbol.observable` when
 * available, otherwise falls back to the legacy string `'@@observable'`.
 *
 * This module augments the global `SymbolConstructor` interface to include
 * the `observable` property, enabling TypeScript to recognize it.
 */
declare global {
  interface SymbolConstructor {
    readonly observable: symbol;
  }
}

/**
 * The observable identifier used throughout the application.
 *
 * It is either the native `Symbol.observable` (if the environment supports it)
 * or the fallback string `'@@observable'`.
 *
 * The `/* #__PURE__ */` comment hints to bundlers that this IIFE has no side
 * effects.
 */
const $$observable: symbol | '@@observable' = /* #__PURE__ */ (() => {
  // Detect native Symbol.observable support without using `any`.
  if (typeof Symbol === 'function') {
    const maybeObservable = (Symbol as unknown as { observable?: symbol }).observable;
    if (maybeObservable !== undefined) {
      return maybeObservable;
    }
  }
  return '@@observable' as const;
})();

export default $$observable;