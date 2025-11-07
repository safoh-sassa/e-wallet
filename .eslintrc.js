module.exports = {
  extends: '@react-native/eslint-config',
  root: true,
  env: {
    node: true,
    jest: true,
  },
  rules: {
    'react-native/no-inline-styles': 'off',
    'react/react-in-jsx-scope': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }],
    '@typescript-eslint/no-shadow': 'warn',
    'react-hooks/exhaustive-deps': 'warn',
    'no-undef-init': 'off',
  },
  ignorePatterns: [
    'node_modules/',
    'dist/',
    'build/',
    '.expo/',
    'ios/',
    'android/',
    '*.config.js',
    '.eslintrc.js',
    'src/database/migrations/',
    'drizzle.config.ts',
  ],
};