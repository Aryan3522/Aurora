const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

// Fix for Windows paths with spaces in Metro/Expo ESM loader
const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

module.exports = withNativeWind(config, { 
  input: path.resolve(projectRoot, "src/assets/global.css") 
});
