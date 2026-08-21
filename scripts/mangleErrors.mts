/**
 * Babel plugin that mangles error messages to reduce bundle size.
 *
 * This plugin scans for `throw new Error` statements and replaces the error
 * message with an index that maps to a lookup table stored in `errors.json`.
 * When `minify` is disabled, the plugin injects a conditional expression that
 * returns the original message in development and the indexed message in
 * production.
 *
 * The plugin maintains a persistent `errors.json` file so that error indices
 * remain stable across builds.
 *
 * @module mangleErrors
 */
import type { Node, PluginObj, PluginPass } from '@babel/core'
import * as helperModuleImports from '@babel/helper-module-imports'
import * as fs from 'node:fs'

type Babel = typeof import('@babel/core')

/**
 * Represents the options for the {@linkcode mangleErrorsPlugin}.
 *
 * @internal
 */
export interface MangleErrorsPluginOptions {
  /**
   * Whether to minify the error messages or not.
   * If `true`, the error messages will be replaced with an index
   * that maps object lookup.
   */
  minify: boolean
}

/**
 * Converts an AST node into a JavaScript string so that it can be added to the
 * error message lookup.
 *
 * Adapted from React (https://github.com/facebook/react/blob/master/scripts/shared/evalToString.js)
 * with some adjustments.
 *
 * @param ast - The AST node or a literal object.
 * @returns The string representation of the node.
 * @throws When encountering an unsupported node type.
 */
const evalToString = (
  ast: Node | { type: 'Literal'; value: string }
): string => {
  switch (ast.type) {
    case 'StringLiteral':
    case 'Literal': // ESLint
      return ast.value
    case 'BinaryExpression': // `+`
      if (ast.operator !== '+') {
        throw new Error('Unsupported binary operator ' + ast.operator)
      }
      return evalToString(ast.left) + evalToString(ast.right)
    case 'TemplateLiteral':
      return ast.quasis.reduce(
        (concatenatedValue, templateElement) =>
          concatenatedValue + templateElement.value.raw,
        ''
      )
    case 'Identifier':
      return ast.name
    default:
      throw new Error('Unsupported type ' + ast.type)
  }
}

/**
 * Babel plugin that mangles error messages based on the provided options.
 *
 * @param babel - The Babel instance.
 * @param options - Plugin configuration.
 * @returns The Babel plugin object.
 */
export const mangleErrorsPlugin = (
  babel: Babel,
  options: MangleErrorsPluginOptions
): PluginObj<PluginPass & MangleErrorsPluginOptions> => {
  const t = babel.types

  // Load existing error lookup file so that indices remain stable across builds.
  let errorsFileContent = ''
  if (fs.existsSync('errors.json')) {
    errorsFileContent = fs.readFileSync('errors.json').toString()
  }
  const errors = Object.values(JSON.parse(errorsFileContent || '{}'))

  // Tracks whether the errors array has been modified.
  let changeInArray = false

  return {
    name: 'mangle-errors-plugin',
    pre: () => {
      changeInArray = false
    },
    visitor: {
      ThrowStatement(path) {
        if (
          !('arguments' in path.node.argument) ||
          !t.isNewExpression(path.node.argument)
        ) {
          return
        }
        const args = path.node.argument.arguments
        const { minify } = options

        if (args && args[0]) {
          // Skip processing for certain argument types that have already been handled.
          if (
            path.node.argument.arguments[0].type === 'Identifier' ||
            path.node.argument.arguments[0].type === 'NumericLiteral' ||
            path.node.argument.arguments[0].type === 'ConditionalExpression' ||
            path.node.argument.arguments[0].type === 'CallExpression' ||
            !t.isExpression(path.node.argument.arguments[0]) ||
            !t.isIdentifier(path.node.argument.callee)
          ) {
            return
          }

          const errorName = path.node.argument.callee.name
          const errorMsgLiteral = evalToString(path.node.argument.arguments[0])

          if (errorMsgLiteral.includes('Super expression')) {
            // Ignore Babel runtime error messages.
            return
          }

          // Retrieve or assign an index for the error message.
          let errorIndex = errors.indexOf(errorMsgLiteral)
          if (errorIndex === -1) {
            errors.push(errorMsgLiteral)
            errorIndex = errors.length - 1
            changeInArray = true
          }

          // Import the helper that formats production error messages.
          const formatProdErrorMessageIdentifier = helperModuleImports.addNamed(
            path,
            'formatProdErrorMessage',
            '@internal/utils/formatProdErrorMessage',
            { nameHint: 'formatProdErrorMessage' }
          )

          // Create a call expression that produces the formatted message.
          const prodMessage = t.callExpression(
            formatProdErrorMessageIdentifier,
            [t.numericLiteral(errorIndex)]
          )

          if (minify) {
            path.replaceWith(
              t.throwStatement(
                t.newExpression(t.identifier(errorName), [prodMessage])
              )
            )
          } else {
            path.replaceWith(
              t.throwStatement(
                t.newExpression(t.identifier(errorName), [
                  t.conditionalExpression(
                    t.binaryExpression(
                      '===',
                      t.identifier('process.env.NODE_ENV'),
                      t.stringLiteral('production')
                    ),
                    prodMessage,
                    path.node.argument.arguments[0]
                  )
                ])
              )
            )
          }
        }
      }
    },
    post: () => {
      // Persist any new errors to the lookup file.
      if (changeInArray) {
        fs.writeFileSync('errors.json', JSON.stringify({ ...errors }, null, 2))
      }
    }
  }
}

export default mangleErrorsPlugin