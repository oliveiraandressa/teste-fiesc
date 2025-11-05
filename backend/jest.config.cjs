module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.jsx?$': 'babel-jest'
  },
  testMatch: [
    '<rootDir>/src/**/*.test.(js|cjs|mjs)'
  ],
  moduleFileExtensions: ['js', 'cjs', 'mjs', 'json', 'node'],
  setupFiles: ['<rootDir>/jest.setup.js'],
  collectCoverage: true,
  coverageDirectory: '<rootDir>/coverage',
  transformIgnorePatterns: ['/node_modules/']
};