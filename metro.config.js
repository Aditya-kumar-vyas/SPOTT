const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// @tanstack/react-query's `module` field points at a path Metro's package-exports
// resolver can't follow on web (resolves to build/legacy/index.js and fails).
// Disabling package exports falls back to mainFields resolution, which works.
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
