module.exports = {
  testEnvironment: 'node',
  clearMocks: true,
  coverageProvider: 'v8',
  testMatch: ['**/__tests__/**/*.spec.js'],
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup/test.database.js'],
};
