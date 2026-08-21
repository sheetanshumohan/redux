/**
 * Legacy private action types reserved by Redux.
 *
 * This module is retained solely for backward compatibility with code that
 * may still import `ActionTypes`. New Redux Toolkit slices generate their own
 * action types automatically, so direct usage of these constants is discouraged.
 *
 * The original implementation generated unique strings using a random
 * component to avoid collisions. That behavior is preserved.
 */

const randomString = (): string =>
  Math.random().toString(36).substring(7).split('').join('.');

interface ActionTypesShape {
  readonly INIT: string;
  readonly REPLACE: string;
  readonly PROBE_UNKNOWN_ACTION: () => string;
}

/* MIGRATION_NOTE: In Redux Toolkit, internal action types are generated
   automatically. This object remains exported to avoid breaking imports
   in existing code. Prefer using slice‑generated actions instead. */
const ActionTypes: ActionTypesShape = {
  INIT: `@@redux/INIT${/* #__PURE__ */ randomString()}`,
  REPLACE: `@@redux/REPLACE${/* #__PURE__ */ randomString()}`,
  PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${randomString()}`,
} as const;

export default ActionTypes;