// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  {
    // Flag raw hex colors outside the theme — components must use semantic
    // tokens from @/theme instead. See AGENTS.md §9.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/theme/**"],
    rules: {
      'no-restricted-syntax': ['warn', {
        selector: "Literal[value=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/]",
        message: 'Use semantic tokens from @/theme, not raw hex.',
      }],
    },
  },
]);
