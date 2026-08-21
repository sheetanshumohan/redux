/**
 * Monokai theme definition for syntax highlighting.
 * This module exports a plain JavaScript object describing the color
 * palette and style mappings used by the code highlighter.
 *
 * The original implementation used CommonJS (`module.exports`). It has
 * been migrated to an ES module export to align with modern JavaScript
 * practices while preserving the exact runtime behavior.
 */

/**
 * @typedef {Object} PlainStyle
 * @property {string} color - Text color.
 * @property {string} backgroundColor - Background color.
 */

/**
 * @typedef {Object} StyleDefinition
 * @property {string[]} types - Token types the style applies to.
 * @property {{ color: string }} style - CSS style for the token types.
 */

/**
 * @type {{ plain: PlainStyle, styles: StyleDefinition[] }}
 */
export const monokaiTheme = {
  plain: {
    color: '#f8f8f2',
    backgroundColor: '#272822',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: {
        color: '#c6cad2',
      },
    },
    {
      types: ['punctuation'],
      style: {
        color: '#F8F8F2',
      },
    },
    {
      types: ['property', 'tag', 'constant', 'symbol', 'deleted'],
      style: {
        color: '#F92672',
      },
    },
    {
      types: ['boolean', 'number'],
      style: {
        color: '#AE81FF',
      },
    },
    {
      types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'],
      style: {
        color: '#a6e22e',
      },
    },
    {
      types: ['operator', 'entity', 'url', 'variable'],
      style: {
        color: '#F8F8F2',
      },
    },
    {
      types: ['atrule', 'attr-value', 'function'],
      style: {
        color: '#E6D874',
      },
    },
    {
      types: ['keyword'],
      style: {
        color: '#F92672',
      },
    },
    {
      types: ['regex', 'important'],
      style: {
        color: '#FD971F',
      },
    },
  ],
};

export default monokaiTheme;