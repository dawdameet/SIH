const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Create a mock react-dom module
const mockReactDom = path.resolve(__dirname, 'react-dom-mock.js');

// Add resolver configuration to handle react-dom compatibility
config.resolver.alias = {
  'react-dom': mockReactDom,
  'react-dom/client': mockReactDom,
};

// Add resolver configuration for better compatibility
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];
config.resolver.platforms = ['native', 'android', 'ios', 'web'];

module.exports = config;
