module.exports = {
  root: true,
  extends: '@react-native-community',

  rules: {
    // 🔧 React / Hooks
    'react-hooks/exhaustive-deps': 'warn', // not error
    'react/react-in-jsx-scope': 'off', // not needed in RN 0.70+

    // 🔧 General JS
    'no-unused-vars': ['warn', {argsIgnorePattern: '^_'}],
    'no-console': 'off',

    // 🔧 Styling flexibility
    'react-native/no-inline-styles': 'off',

    // 🔧 Async / Code style
    'no-async-promise-executor': 'off',
    'comma-dangle': 'off',
  },
};
