const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

// Fix for Windows paths with spaces in Metro/Expo ESM loader
const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

// Enable package exports support for better ESM compatibility
config.resolver.unstable_enablePackageExports = true;

// Prefer react-native condition even on web to avoid untranspiled ESM leaks
config.resolver.unstable_conditionsByPlatform = {
  ...config.resolver.unstable_conditionsByPlatform,
  web: ["react-native", "browser"],
};

// Exclude debugger tools from the application bundle
config.resolver.blockList = [
  ...(config.resolver.blockList || []),
  /node_modules\/@react-native\/debugger-frontend\/.*/,
  /node_modules\/react-devtools-core\/.*/,
];

// Mock debugger tools to prevent them from leaking into the bundle
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  '@react-native/debugger-frontend': path.resolve(projectRoot, 'mocks/empty-module.js'),
  'react-devtools-core': path.resolve(projectRoot, 'mocks/empty-module.js'),
};

module.exports = withNativeWind(config, { 
  input: path.resolve(projectRoot, "src/assets/global.css") 
});
