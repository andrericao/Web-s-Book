const expo = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');

const semReact = ['react', 'react-*', 'react/*', 'expo*', '@expo/*', 'axios', 'zustand', '@tanstack/*'];

module.exports = [
  { ignores: ['dist/', 'coverage/', '.expo/', 'node_modules/', '.claude/'] },
  ...expo,
  prettier,
  { files: ['jest.setup.js'], languageOptions: { globals: { jest: 'readonly' } } },
  {
    // DDD: o domínio são regras puras e não conhece as outras camadas.
    files: ['src/modules/*/domain/**'],
    ignores: ['**/*.test.*'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [...semReact, '**/application/**', '**/infrastructure/**', '**/ui/**'] },
      ],
    },
  },
  {
    files: ['src/modules/*/application/**'],
    ignores: ['**/*.test.*'],
    rules: { 'no-restricted-imports': ['error', { patterns: ['axios', '**/ui/**'] }] },
  },
  {
    // Telas e componentes não falam com a API direto.
    files: ['app/**', 'src/modules/*/ui/**', 'src/shared/ui/**'],
    ignores: ['**/*.test.*'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['axios', '**/infrastructure/**', '**/shared/http/clienteHttp'] },
      ],
    },
  },
];
