/**
 * Formats a minified Redux error message for production builds.
 *
 * The returned string contains a short error identifier and a URL that points
 * to the Redux documentation where the full error description can be found.
 *
 * This utility mirrors the behaviour of Redux's internal
 * `formatProdErrorMessage` helper. It should **not** be imported directly by
 * application code; instead, throw errors with a message that includes the
 * error code. During the production build the message will be replaced with a
 * compact code that can be looked up via the generated URL.
 *
 * @param code - The numeric error code emitted by Redux.
 * @returns A formatted error message string.
 */
export function formatProdErrorMessage(code: number): string {
  return `Minified Redux error #${code}; visit https://redux.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
}