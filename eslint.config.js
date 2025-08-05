// @ts-check
import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import angular from 'angular-eslint';
import importPlugin from 'eslint-plugin-import';
import eslintPluginJsonc from 'eslint-plugin-jsonc';
import prettierPlugin from 'eslint-plugin-prettier';
import rxjsX from 'eslint-plugin-rxjs-x';
import unusedImports from 'eslint-plugin-unused-imports';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['node_modules', '.angular'],
    files: ['**/*.ts'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    settings: {
      'import/parsers': {
        '@typescript-eslint/parser': ['.ts'],
      },
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
          alwaysTryTypes: true, // Це опціонально, якщо потрібно розв'язувати @types пакети
        },
        node: true,
      },
    },
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
      rxjsX.configs.strict,
      importPlugin.flatConfigs.recommended,
      importPlugin.flatConfigs.typescript,
      stylistic.configs.recommended,
    ],
    processor: angular.processInlineTemplates,
    plugins: {
      'unused-imports': unusedImports,
    },
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
      '@angular-eslint/component-class-suffix': [
        'error',
        {
          suffixes: ['Component', 'Page'],
        },
      ],
      camelcase: 'off',
      eqeqeq: ['error', 'always'],
      'no-console': 'warn',
      'lines-between-class-members': 'off',
      'no-useless-constructor': 'warn',
      'default-param-last': 'off',
      'dot-notation': 'warn',
      'no-use-before-define': 'warn',
      'no-unused-expressions': 'off',
      'no-var': 'off',
      'prefer-const': 'off',
      'no-async-promise-executor': 'off',
      'no-useless-computed-key': 'off',
      'no-proto': 'off',
      'no-unneeded-ternary': 'off',
      'accessor-pairs': 'off',
      'no-useless-return': 'off',
      'array-callback-return': 'off',
      'prefer-spread': 'off',
      '@typescript-eslint/no-empty-function': [
        'error',
        {
          allow: ['constructors'],
        },
      ],
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-empty-interface': 'warn',
      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        {
          accessibility: 'explicit',
          overrides: {
            accessors: 'explicit',
            constructors: 'no-public',
            methods: 'explicit',
            properties: 'explicit',
            parameterProperties: 'explicit',
          },
        },
      ],
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/prefer-as-const': 'off',
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-this-alias': 'error',
      'import/no-duplicates': 'warn',
      'import/no-deprecated': 'warn',
      'import/no-named-default': 'warn',
      'import/export': 'warn',
      'import/first': 'off',
      'import/no-empty-named-blocks': 'warn',
      'import/no-extraneous-dependencies': 'warn',
      'import/no-mutable-exports': 'error',
      'import/no-absolute-path': 'off',
      'import/no-cycle': 'warn',
      'import/no-relative-packages': 'warn',
      'import/newline-after-import': 'error',
      'import/order': [
        'error', // Рівень: 'error', 'warn' або 'off'
        {
          groups: [
            'builtin', // Вбудовані модулі Node.js (наприклад, 'path', 'fs')
            'external', // Сторонні npm-пакети (наприклад, '@angular/core', 'rxjs')
            'internal', // Ваші власні модулі, що використовують alias-и (наприклад, '@app/', '@core/')
            ['parent', 'sibling', 'index'], // Відносні імпорти (../, ./, ./index)
            'object', // Динамічні імпорти (наприклад, `import('module')`)
            'type', // TypeScript `import type`
          ],
          pathGroups: [
            // Приклад налаштування для ваших alias-ів, щоб вони потрапляли в групу 'internal'
            {
              pattern: '@app/**',
              group: 'internal',
              position: 'after', // Після інших внутрішніх
            },
            {
              pattern: '@core/**',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: '@shared/**',
              group: 'internal',
              position: 'after',
            },
            // ...інші ваші alias-и
          ],
          pathGroupsExcludedImportTypes: ['builtin', 'external'], // Виключаємо системні та зовнішні з pathGroups
          'newlines-between': 'always', // Вимагати порожній рядок між групами імпортів
          alphabetize: {
            // Сортувати імпорти в межах кожної групи за алфавітом
            order: 'asc', // Сортувати за зростанням
            caseInsensitive: true, // Ігнорувати регістр при сортуванні
          },
          warnOnUnassignedImports: false, // Запобігає попередженням для імпортів без призначення (наприклад, `import 'zone.js'`)
        },
      ],
      'unused-imports/no-unused-imports': 'warn',
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/member-delimiter-style': [
        'error',
        {
          multiline: {
            delimiter: 'semi',
            requireLast: true,
          },
          multilineDetection: 'brackets',
          overrides: {
            interface: {
              multiline: {
                delimiter: 'semi',
                requireLast: true,
              },
            },
          },
          singleline: {
            delimiter: 'semi',
          },
        },
      ],
      '@stylistic/keyword-spacing': [
        'error',
        {
          overrides: {
            if: { after: false },
            for: { after: false },
            while: { after: false },
            static: { after: false },
            as: { after: false },
          },
        },
      ],
      '@stylistic/semi': [
        'error',
        'always',
        {
          omitLastInOneLineBlock: true,
        },
      ],
      '@stylistic/no-extra-semi': 'error',
      '@stylistic/max-len': [
        'error',
        {
          code: 150,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
        },
      ],
      '@stylistic/comma-dangle': [
        'error',
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'never',
          exports: 'never',
          functions: 'never',
        },
      ],
      '@stylistic/object-curly-spacing': ['error', 'always', { arraysInObjects: false }],
      '@stylistic/linebreak-style': ['error', 'unix'],
      '@stylistic/padding-line-between-statements': [
        'error',
        {
          blankLine: 'always',
          prev: '*',
          next: ['if', 'for', 'while', 'switch', 'try'],
        },
        {
          blankLine: 'always',
          prev: '*',
          next: 'return',
        },
        {
          blankLine: 'always',
          prev: 'multiline-expression',
          next: '*',
        },
        {
          blankLine: 'always',
          prev: '*',
          next: 'multiline-expression',
        },
        {
          blankLine: 'always',
          prev: ['const', 'let', 'var'],
          next: '*',
        },
        {
          blankLine: 'any',
          prev: ['const', 'let', 'var'],
          next: ['const', 'let', 'var'],
        },
      ],
      '@stylistic/lines-between-class-members': [
        'error',
        {
          enforce: [
            { blankLine: 'always', prev: '*', next: 'method' },

            { blankLine: 'always', prev: 'method', next: '*' },

            { blankLine: 'always', prev: 'field', next: 'method' },
          ],
        },
      ],
      '@stylistic/no-multiple-empty-lines': [
        'error',
        {
          max: 1,
          maxEOF: 1,
          maxBOF: 1,
        },
      ],
    },
  },
  {
    files: ['**/*.mjs', '**/*.js', '**/*.cjs'],
    ignores: ['node_modules/', 'dist/', '.angular/', 'coverage/'],
    extends: [eslint.configs.recommended],
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      'prettier/prettier': [
        'error',
        {
          singleQuote: true,
          trailingComma: 'all',
          printWidth: 130,
          tabWidth: 2,
          useTabs: false,
          semi: true,
          arrowParens: 'always',
          bracketSpacing: true,
          htmlWhitespaceSensitivity: 'css',
          singleAttributePerLine: true,
        },
      ],
    },
  },
  {
    files: ['**/*.json'],
    extends: [eslintPluginJsonc.configs['flat/recommended-with-json']],
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      '@angular-eslint/template/prefer-self-closing-tags': ['warn'],
      '@angular-eslint/template/attributes-order': ['warn'],
      '@angular-eslint/template/no-duplicate-attributes': ['warn'],
      '@angular-eslint/template/use-track-by-function': ['error'],
      '@angular-eslint/template/alt-text': ['warn'],
      '@angular-eslint/template/click-events-have-key-events': ['warn'],
      '@angular-eslint/template/elements-content': ['warn'],
      '@angular-eslint/template/interactive-supports-focus': ['warn'],
      '@angular-eslint/template/no-any': ['warn'],
      '@angular-eslint/template/no-distracting-elements': ['warn'],
      '@angular-eslint/template/no-inline-styles': ['warn'],
      '@angular-eslint/template/no-interpolation-in-attributes': ['warn'],
      '@angular-eslint/template/prefer-at-empty': 'warn',
      '@angular-eslint/template/prefer-control-flow': ['error'],
      '@angular-eslint/template/prefer-ngsrc': ['warn'],
      '@angular-eslint/template/prefer-template-literal': ['error'],
      '@angular-eslint/template/table-scope': ['warn'],
      '@angular-eslint/template/valid-aria': ['warn'],
      '@angular-eslint/template/prefer-static-string-properties': ['warn'],
    },
  },
);
