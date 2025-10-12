import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    ignores: ['**/.pnp.*', '**/.pnp/**', '**/node_modules/**', '**/dist/**'],
  },
  {
    files: ['**/*.mjs'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.es2022,
      },
      ecmaVersion: 2022,
      sourceType: 'module',
    },
  },
  {
    files: ['**/*.{js,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.es2022,
      },
      ecmaVersion: 2022,
      sourceType: 'commonjs',
    },
    rules: {
      // Permitir console.log en Node.js
      'no-console': 'off',
      // Permitir variables no usadas que empiecen con _
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
]);
