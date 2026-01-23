/**
 * ESLint Configuration
 * Linting rules for the GLO Assembly frontend with full TypeScript support
 */

import type { Linter } from 'eslint';
import js from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import importPlugin from 'eslint-plugin-import';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import globals from 'globals';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __dirname equivalent for ES modules
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ============================================
// Type Definitions
// ============================================

/**
 * ESLint flat configuration type
 */
type FlatConfig = Linter.Config;

/**
 * ESLint rules configuration
 */
type Rules = Linter.RulesRecord;

// ============================================
// Configuration Constants
// ============================================

/**
 * Files and directories to ignore
 */
const IGNORE_PATTERNS: string[] = [
  'node_modules/**',
  'dist/**',
  'build/**',
  'coverage/**',
  '.vite/**',
  '*.config.js',
  'public/**',
  '**/*.d.ts',
  'vite-env.d.ts',
];

/**
 * Import order groups for organizing imports
 */
const IMPORT_ORDER_GROUPS = [
  ['builtin', 'external'],
  ['internal'],
  ['parent', 'sibling'],
  'index',
  ['type'],
];

// ============================================
// Rule Configurations
// ============================================

/**
 * TypeScript-specific rules
 */
const typeScriptRules: Rules = {
  // TypeScript ESLint rules
  '@typescript-eslint/no-unused-vars': [
    'warn',
    {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      caughtErrorsIgnorePattern: '^_',
      destructuredArrayIgnorePattern: '^_',
    },
  ],
  '@typescript-eslint/no-explicit-any': 'warn',
  '@typescript-eslint/explicit-function-return-type': 'off',
  '@typescript-eslint/explicit-module-boundary-types': 'off',
  '@typescript-eslint/no-empty-interface': 'warn',
  '@typescript-eslint/no-empty-function': ['error', { allow: ['arrowFunctions'] }],
  '@typescript-eslint/no-inferrable-types': 'error',
  '@typescript-eslint/no-non-null-assertion': 'warn',
  '@typescript-eslint/no-unnecessary-type-assertion': 'warn',
  '@typescript-eslint/prefer-as-const': 'error',
  '@typescript-eslint/prefer-optional-chain': 'error',
  '@typescript-eslint/prefer-nullish-coalescing': 'warn',
  '@typescript-eslint/consistent-type-imports': [
    'error',
    {
      prefer: 'type-imports',
      disallowTypeAnnotations: true,
      fixStyle: 'separate-type-imports',
    },
  ],
  '@typescript-eslint/naming-convention': [
    'warn',
    {
      selector: 'interface',
      format: ['PascalCase'],
    },
    {
      selector: 'typeAlias',
      format: ['PascalCase'],
    },
    {
      selector: 'enum',
      format: ['PascalCase'],
    },
    {
      selector: 'enumMember',
      format: ['UPPER_CASE'],
    },
  ],
  '@typescript-eslint/no-use-before-define': [
    'error',
    {
      functions: false,
      classes: false,
      variables: true,
      typedefs: false,
    },
  ],
  '@typescript-eslint/member-ordering': [
    'warn',
    {
      default: [
        // Index signature
        'signature',
        // Fields
        'public-static-field',
        'protected-static-field',
        'private-static-field',
        'public-decorated-field',
        'protected-decorated-field',
        'private-decorated-field',
        'public-instance-field',
        'protected-instance-field',
        'private-instance-field',
        'public-abstract-field',
        'protected-abstract-field',
        // Constructors
        'public-constructor',
        'protected-constructor',
        'private-constructor',
        // Methods
        'public-static-method',
        'protected-static-method',
        'private-static-method',
        'public-decorated-method',
        'protected-decorated-method',
        'private-decorated-method',
        'public-instance-method',
        'protected-instance-method',
        'private-instance-method',
        'public-abstract-method',
        'protected-abstract-method',
      ],
    },
  ],

  // Disable base rules that conflict with TypeScript versions
  'no-unused-vars': 'off',
  'no-undef': 'off',
  'no-use-before-define': 'off',
  'no-shadow': 'off',
  '@typescript-eslint/no-shadow': 'error',
  'no-empty-function': 'off',
};

/**
 * Import plugin rules
 */
const importRules: Rules = {
  'import/order': [
    'error',
    {
      groups: IMPORT_ORDER_GROUPS,
      'newlines-between': 'always',
      alphabetize: { order: 'asc', caseInsensitive: true },
      pathGroups: [
        {
          pattern: 'react',
          group: 'builtin',
          position: 'before',
        },
        {
          pattern: '@/**',
          group: 'internal',
          position: 'before',
        },
        {
          pattern: '@/types/**',
          group: 'type',
          position: 'after',
        },
      ],
      pathGroupsExcludedImportTypes: ['react'],
      distinctGroup: false,
      warnOnUnassignedImports: false,
    },
  ],
  'import/no-unresolved': 'error',
  'import/no-cycle': ['error', { maxDepth: 2 }],
  'import/no-duplicates': ['error', { 'prefer-inline': true }],
  'import/newline-after-import': ['error', { count: 1 }],
  'import/first': 'error',
  'import/no-self-import': 'error',
  'import/no-absolute-path': 'error',
  'import/extensions': [
    'error',
    'never',
    {
      json: 'always',
      css: 'always',
      scss: 'always',
    },
  ],
};

/**
 * React-specific rules
 */
const reactRules: Rules = {
  'react/prop-types': 'off', // Using TypeScript for prop validation
  'react/react-in-jsx-scope': 'off', // Not needed with React 17+
  'react/jsx-uses-react': 'off', // Not needed with React 17+
  'react/jsx-no-target-blank': ['error', { allowReferrer: false }],
  'react/jsx-key': ['error', { checkFragmentShorthand: true }],
  'react/no-array-index-key': 'warn',
  'react/no-unused-prop-types': 'warn',
  'react/jsx-pascal-case': ['error', { allowAllCaps: false }],
  'react/jsx-curly-brace-presence': ['error', { props: 'never', children: 'never' }],
  'react/self-closing-comp': ['error', { component: true, html: true }],
  'react/jsx-boolean-value': ['error', 'never'],
  'react/jsx-no-useless-fragment': 'error',
  'react/function-component-definition': [
    'error',
    {
      namedComponents: 'arrow-function',
      unnamedComponents: 'arrow-function',
    },
  ],
  'react-hooks/rules-of-hooks': 'error',
  'react-hooks/exhaustive-deps': 'warn',
};

/**
 * General JavaScript rules
 */
const generalRules: Rules = {
  'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
  'no-debugger': 'error',
  'no-alert': 'error',
  'prefer-const': 'error',
  'no-var': 'error',
  'object-shorthand': ['error', 'always'],
  'prefer-template': 'error',
  'template-curly-spacing': ['error', 'never'],
  'array-callback-return': 'error',
  'no-duplicate-imports': 'off', // Using import/no-duplicates instead
  'consistent-return': 'warn',
  'default-case': 'warn',
  'dot-notation': 'error',
  'eqeqeq': ['error', 'always', { null: 'ignore' }],
  'no-else-return': ['error', { allowElseIf: false }],
  'no-implicit-coercion': 'error',
  'no-nested-ternary': 'warn',
  'no-unneeded-ternary': 'error',
  'prefer-arrow-callback': 'error',
  'prefer-destructuring': [
    'warn',
    {
      array: true,
      object: true,
    },
    {
      enforceForRenamedProperties: false,
    },
  ],
};

// ============================================
// Configuration
// ============================================

/**
 * ESLint flat configuration
 * @see https://eslint.org/docs/latest/use/configure/configuration-files-new
 */
const config: FlatConfig[] = [
  // ============================================
  // Ignore patterns
  // ============================================
  {
    ignores: IGNORE_PATTERNS,
  },

  // ============================================
  // Global settings
  // ============================================
  {
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
          moduleDirectory: ['node_modules', 'src'],
        },
      },
      'import/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },
      'import/extensions': ['.js', '.jsx', '.ts', '.tsx'],
    },
  },

  // ============================================
  // JavaScript files configuration
  // ============================================
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2024,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      import: importPlugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactPlugin.configs.recommended.rules,
      ...generalRules,
      ...importRules,
      ...reactRules,
    },
  },

  // ============================================
  // TypeScript files configuration
  // ============================================
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['vite.config.ts', 'eslint.config.ts'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2024,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      '@typescript-eslint': tseslint as any,
      import: importPlugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactPlugin.configs.recommended.rules,
      ...generalRules,
      ...importRules,
      ...reactRules,
      ...typeScriptRules,
    },
  },

  // ============================================
  // Test files overrides
  // ============================================
  {
    files: ['**/*.test.{js,jsx,ts,tsx}', '**/*.spec.{js,jsx,ts,tsx}'],
    languageOptions: {
      globals: {
        ...globals.jest,
        ...globals.mocha,
        describe: 'readonly',
        it: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        test: 'readonly',
        jest: 'readonly',
        vi: 'readonly', // Vitest
      },
    },
    rules: {
      'no-console': 'off',
      'import/no-extraneous-dependencies': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // ============================================
  // Config files overrides
  // ============================================
  {
    files: ['*.config.{js,ts}', 'scripts/**/*.{js,ts}'],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.node,
      },
      parserOptions: {
        project: './tsconfig.node.json',
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      '@typescript-eslint': tseslint as any,
    },
    rules: {
      'no-console': 'off',
      'import/no-extraneous-dependencies': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
];

// ============================================
// Exports
// ============================================

export default config;