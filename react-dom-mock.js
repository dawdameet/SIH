// Mock react-dom module for React Native compatibility
// This prevents Clerk from failing when trying to import react-dom

module.exports = {
  createPortal: () => null,
  render: () => null,
  unmountComponentAtNode: () => null,
  findDOMNode: () => null,
  unstable_batchedUpdates: (fn) => fn(),
  flushSync: (fn) => fn(),
  // Add any other react-dom methods that might be needed
};
