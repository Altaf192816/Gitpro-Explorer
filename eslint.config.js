import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from 'typescript-eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [
      ...tseslint.configs.recommendedTypeChecked,
      jsxA11y.flatConfigs.recommended,
    ],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
        sourceType: 'module',
      },
    },
    settings: { react: { version: '18.3.1' } },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      react,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      'newline-before-return': 'error',
      'no-console': 'error',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'no-shadow': [
        'error',
        {
          hoist: 'never',
        },
      ],
      'arrow-body-style': ['error', 'as-needed'],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            /*Third party library imports */
            ['^react(.*)$', '^[a-z]', '^@reduxjs(.*)$', '^@mui(.*)$'],
            /*Import that start with vite */
            ['^vite(.*)$', '^@vite(.*)'],
            /* Imports that start with the @ symbol */
            ['^@'],
            /* Relative imports that go up a directory level */
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            /* Relative imports within the same directory */
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
          ],
        },
      ],
    },
  },
);
