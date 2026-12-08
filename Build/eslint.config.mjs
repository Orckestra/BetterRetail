import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

/** Style rules carried over from the former tslint.json. Formatting rules (spacing, quotes) are left to the editor. */
export default defineConfig({
    files: ['Typescript/**/*.ts'],
    extends: [tseslint.configs.base],
    rules: {
        'curly': 'error',
        'eqeqeq': ['error', 'always', { null: 'ignore' }],
        'guard-for-in': 'error',
        'no-bitwise': 'error',
        'no-caller': 'error',
        'no-console': ['error', { allow: ['log', 'warn', 'error'] }],
        'no-new-wrappers': 'error',
        'no-debugger': 'error',
        'no-dupe-keys': 'error',
        'no-empty': 'error',
        'no-eval': 'error',
        'no-fallthrough': 'error',
        'no-unreachable': 'error',
        'no-unused-expressions': 'error',
        'radix': 'error',
        'quotes': ['error', 'single', { avoidEscape: true }],
        'semi': 'error',
        'max-len': ['error', { code: 150 }],
        'no-trailing-spaces': 'error'
    }
});
