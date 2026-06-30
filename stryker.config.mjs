/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
const config = {
  packageManager: "npm",
  reporters: ["html", "clear-text", "progress"],
  testRunner: "command",
  commandRunner: {
    command: "npm test"
  },
  mutate: [
    "src/**/*.js"
  ],
  coverageAnalysis: "off"
};

export default config;