import type { OxlintConfig } from 'vite-plus/lint'
import { lintIgnores } from './ignores.ts'

export const lintConfig = {
  env: {
    builtin: true,
  },

  ignorePatterns: [...lintIgnores],

  plugins: ['oxc', 'typescript', 'vitest'],

  jsPlugins: [
    {
      name: 'vite-plus',
      specifier: 'vite-plus/oxlint-plugin',
    },
  ],

  options: {
    reportUnusedDisableDirectives: 'warn',
    typeAware: true,
    typeCheck: true,
  },

  rules: {
    'no-console': ['error', { allow: ['warn', 'error'] }],
    'no-debugger': 'error',
    'no-duplicate-imports': 'error',
    'no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      },
    ],
    'prefer-const': 'error',
    'typescript/ban-ts-comment': [
      'error',
      {
        'ts-expect-error': 'allow-with-description',
      },
    ],
    'typescript/consistent-type-imports': [
      'error',
      {
        prefer: 'type-imports',
        fixStyle: 'separate-type-imports',
      },
    ],
    'typescript/no-floating-promises': 'error',
    'vite-plus/prefer-vite-plus-imports': 'error',
  },

  overrides: [
    {
      files: ['apps/*/src/**/*.{js,jsx,ts,tsx}'],
      env: {
        browser: true,
      },
    },
    {
      files: ['apps/*/src/**/*.{ts,tsx}', 'packages/*/src/**/*.{jsx,tsx}'],
      plugins: ['jsx-a11y', 'oxc', 'react', 'typescript'],
      rules: {
        'react/rules-of-hooks': 'error',
        'react/exhaustive-deps': 'warn',
        'react/self-closing-comp': 'error',
        'react/only-export-components': [
          'warn',
          {
            allowConstantExport: true,
          },
        ],
        'jsx-a11y/alt-text': 'error',
        'jsx-a11y/anchor-is-valid': 'error',
        'jsx-a11y/click-events-have-key-events': 'error',
      },
    },
    {
      files: ['**/__tests__/**/*.{js,jsx,ts,tsx}', '**/*.{spec,test}.{js,jsx,ts,tsx}'],
      rules: {
        'vitest/no-focused-tests': 'error',
        'vitest/no-disabled-tests': 'error',
      },
    },
    {
      files: [
        '**/*.config.{js,mjs,cjs,ts,mts,cts}',
        'internal/tooling/**/*.{js,mjs,cjs,ts,mts,cts}',
        'scripts/**/*.{js,mjs,cjs,ts,mts,cts}',
      ],
      env: {
        node: true,
      },
      rules: {
        'no-console': 'off',
      },
    },
  ],
} satisfies OxlintConfig
