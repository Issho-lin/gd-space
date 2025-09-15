/*
 * @Author: linqibin
 * @Date: 2023-05-05 09:54:43
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-05 10:49:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
module.exports = {
  extends: [require.resolve('@umijs/fabric/dist/eslint')],
  parserOptions: {
    project: './tsconfig.json',
  },
  rules: {
    quotes: ['error', 'single'],
    semi: ['error', 'never'],
    'no-multi-spaces': ['error'],
    'keyword-spacing': ['error', { before: true }],
    'key-spacing': ['error', { afterColon: true }],
    'comma-spacing': ['error', { before: false, after: true }],
    'arrow-spacing': ['error', { before: true, after: true }],
    'block-spacing': ['error'],
    'object-curly-spacing': ['error', 'always'],
    'space-infix-ops': ['error'],
    'space-before-blocks': ['error'],
    'global-require': 0,
    eqeqeq: ['error', 'always'],
    'no-spaced-func': ['error'],
    'no-empty': ['error', { allowEmptyCatch: true }],
    'use-isnan': ['error'],
    'default-case': ['error'],
    'no-empty-function': ['error'],
    'no-eval': ['error'],
    'no-fallthrough': ['error'],
    'no-global-assign': ['error'],
    'prefer-promise-reject-errors': ['error'],
    radix: ['error'],
    'require-await': ['error'],
    'brace-style': ['error'],
    'jsx-quotes': ['error'],
    'max-depth': ['error', 4],
    'max-nested-callbacks': ['error', 4],
    'dot-notation': 'off',
    '@typescript-eslint/dot-notation': 'off',
  },
}
