import { defineConfig, globalIgnores } from 'eslint/config';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
import typescript from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier/flat';

export default defineConfig([
  {
    files: ['**/*.{ts,tsx,mts,js,jsx,mjs,cjs}'],
    extends: [next.configs['core-web-vitals'], hooks.configs.flat.recommended],
  },
  {
    files: ['**/*.{ts,tsx,mts}'],
    extends: [typescript.configs.recommended],
  },
  prettierConfig,

  {
    files: ['**/*.{ts,tsx,mts}'],

    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/ban-ts-comment': 'error',

      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',

      'no-console': ['error', { allow: ['warn', 'error'] }],

      'no-debugger': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: ['error', 'always'],
      'no-duplicate-imports': 'error',
      'no-nested-ternary': 'error',

      complexity: ['error', 12],
      'max-depth': ['error', 4],
    },
  },

  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'next-env.d.ts',
  ]),
]);
