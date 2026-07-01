export default {
  preset: "ts-jest",
  testEnvironment: "node",
  rootDir: ".",
  testRegex: ".*\\.spec\\.ts$",
  moduleNameMapper: {
    "^@circle/shared$": "<rootDir>/../../packages/shared/src"
  }
};
